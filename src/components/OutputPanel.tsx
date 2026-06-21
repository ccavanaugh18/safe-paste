interface OutputPanelProps {
    value: string;
}

export default function OutputPanel({ value }: OutputPanelProps) {
    const copyOutput = async () => {
        try {
            await navigator.clipboard.writeText(value);
        } catch (err) {
            console.error("Copy failed", err);
        }
    };

    return (
        <section className="border border-slate-800 rounded-2xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Output</h2>
                <button
                    onClick={copyOutput}
                    className="text-white rounded-lg bg-slate-700 hover:bg-slate-600 px-3 py-2 text-sm font-semibold cursor-pointer"
                >
                    Copy
                </button>
            </div>
            <pre className="flex-1 min-h-[500px] resize-none rounded-1xl border border-slate-700 p-4 outline-none whitespace-pre-wrap break-words font-mono">
                {value || "Generated output will appear here..."}
            </pre>
        </section>
    );
}