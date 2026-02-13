import * as Icon from 'lucide-react';

const HistorySidebar = ({ history, onLoad, clearHistory }) => {
    if (!history || history.length === 0) {
        return (
            <aside className="card p-4 h-full flex flex-col items-center justify-center text-center opacity-60" style={{ borderRadius: 0, borderLeft: '1px solid hsl(var(--border))', gridArea: 'history' }}>
                <Icon.History size={48} className="mb-2" />
                <p>No history yet</p>
                <p className="text-sm">Generate a QR code to see it here.</p>
            </aside>
        );
    }

    return (
        <aside className="card p-4 flex flex-col" style={{ borderRadius: 0, borderLeft: '1px solid hsl(var(--border))', minHeight: '100vh' }}>
            <div className="flex justify-between items-center mb-4">
                <h2 className="font-bold text-lg flex items-center gap-2">
                    <Icon.History size={20} /> History
                </h2>
                {/* <button onClick={clearHistory} className="text-xs text-red-500 hover:underline">Clear</button> */}
            </div>

            <div className="flex flex-col gap-3">
                {history.map((item) => (
                    <div
                        key={item.id}
                        className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors dark:hover:bg-slate-800"
                        onClick={() => onLoad(item)}
                    >
                        <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-bold uppercase tracking-wider opacity-70 border px-1 rounded">{item.type}</span>
                            <span className="text-xs opacity-50">{new Date(item.createdAt).toLocaleDateString()}</span>
                        </div>
                        <p className="text-sm truncate opacity-90 font-mono">{typeof item.data === 'string' ? item.data : JSON.stringify(item.data)}</p>
                    </div>
                ))}
            </div>
        </aside>
    );
};

export default HistorySidebar;
