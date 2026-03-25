import { avatarStyleCatalog, getAvatarDataUri } from '../utils/avatars';

const previewSeeds = [
  'anna', 'olivia', 'sam', 'sara', 'lily',
  'clara', 'andy', 'ruben', 'mia', 'noah',
  'liam', 'ava', 'isla', 'leo', 'sofia',
  'jude', 'nora', 'elias', 'zoe', 'aria'
];

function AvatarStyleDialog({ open, selectedStyle, selectedSeed, onSelectAvatar, onClose }) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4" onClick={onClose}>
      <div
        className="max-h-[85vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-white p-5 shadow-xl dark:bg-slate-900"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Choose Avatar Style</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Select any style. It saves immediately.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 px-3 py-1 text-sm text-slate-700 dark:border-slate-700 dark:text-slate-200"
          >
            Close
          </button>
        </div>

        <div className="space-y-5">
          {avatarStyleCatalog.map((style) => (
            <section key={style.id}>
              <div className="mb-2 flex items-center justify-between">
                <h4 className="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100">{style.name}</h4>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  20 avatars
                </span>
              </div>
              <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
                {previewSeeds.map((seed) => (
                  <button
                    key={`${style.id}-${seed}`}
                    type="button"
                    onClick={() => {
                      onSelectAvatar(style.id, seed);
                      onClose();
                    }}
                    className={`h-14 w-14 rounded-xl border-2 transition ${selectedStyle === style.id && selectedSeed === seed ? 'border-indigo-500 ring-2 ring-indigo-300 ring-offset-1 ring-offset-white dark:ring-indigo-700 dark:ring-offset-slate-900' : 'border-transparent hover:border-slate-300 dark:hover:border-slate-600'}`}
                  >
                    <img
                      src={getAvatarDataUri(seed, { size: 92, radius: 20 }, style.id)}
                      alt={`${style.name} preview ${seed}`}
                      className="h-full w-full rounded-xl border border-slate-200 dark:border-slate-700"
                    />
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AvatarStyleDialog;
