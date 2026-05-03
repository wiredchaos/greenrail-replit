export function SettingsPage() {
  return (
    <div className="p-6 h-full overflow-y-auto">
      <h1 className="text-lg font-bold text-cyan-400 neon-text mb-6 uppercase tracking-wider">Settings</h1>

      <div className="max-w-lg space-y-6">
        <section className="bg-white/5 border border-white/10 rounded p-4">
          <h2 className="text-sm font-bold text-white mb-3">Store Information</h2>
          <div className="space-y-3">
            {[
              { label: 'Store Name', defaultValue: 'Greenrail Store' },
              { label: 'Address', defaultValue: '123 Neon Street' },
              { label: 'Phone', defaultValue: '+1 (555) 000-0000' },
              { label: 'Tax Rate (%)', defaultValue: '8' },
            ].map(field => (
              <div key={field.label}>
                <label className="text-xs text-gray-500 block mb-1">{field.label}</label>
                <input
                  defaultValue={field.defaultValue}
                  className="w-full bg-black/40 border border-white/10 rounded px-3 py-1.5 text-white text-sm focus:outline-none focus:border-cyan-500/50"
                />
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white/5 border border-white/10 rounded p-4">
          <h2 className="text-sm font-bold text-white mb-3">Display</h2>
          <div className="space-y-3">
            {[
              { label: 'Enable 3D Effects', type: 'checkbox', checked: true },
              { label: 'Show Grid', type: 'checkbox', checked: true },
              { label: 'Neon Theme', type: 'checkbox', checked: true },
            ].map(setting => (
              <label key={setting.label} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked={setting.checked}
                  className="accent-cyan-400"
                />
                <span className="text-sm text-gray-300">{setting.label}</span>
              </label>
            ))}
          </div>
        </section>

        <section className="bg-white/5 border border-white/10 rounded p-4">
          <h2 className="text-sm font-bold text-white mb-3">Payment Methods</h2>
          <div className="space-y-2">
            {['Cash', 'Credit Card', 'Debit Card', 'Mobile Pay'].map(method => (
              <label key={method} className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked className="accent-cyan-400" />
                <span className="text-sm text-gray-300">{method}</span>
              </label>
            ))}
          </div>
        </section>

        <button className="px-6 py-2 rounded border border-cyan-500/50 text-cyan-400 text-sm hover:bg-cyan-500/10 transition-all">
          Save Settings
        </button>
      </div>
    </div>
  );
}
