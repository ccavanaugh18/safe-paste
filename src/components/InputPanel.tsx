interface InputPanelProps {
    value: string;
    onChange: (value: string) => void;
}

export default function InputPanel({ value, onChange }: InputPanelProps) {
    return (
        <section className="border border-slate-800 rounded-2xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Input</h2>
            </div>
            <textarea
                className="flex-1 min-h-[500px] resize-none rounded-1xl border border-slate-700 p-4 outline-none focus:ring-1 focus:ring-slate-700 font-mono"
                placeholder="Paste your text..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
        </section>
    );
}