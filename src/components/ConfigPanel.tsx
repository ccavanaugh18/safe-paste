import { presets } from "../presets";
import type { Transformation } from "../presets";

interface ConfigPanelProps {
    selectedPreset: string;
    presetConfig: Record<string, boolean>;
    onPresetChange: (presetKey: string) => void;
    onToggle: (key: string, enabled: boolean) => void;
}

export default function ConfigPanel({
    selectedPreset,
    presetConfig,
    onPresetChange,
    onToggle,
}: ConfigPanelProps) {
    const currentPreset = presets[selectedPreset] || presets.none;

    const groupedTransformations = currentPreset.transformations.reduce((acc, t) => {
        const category = t.category || "";
        if (!acc[category]) acc[category] = [];
        acc[category].push(t);
        return acc;
    }, {} as Record<string, Transformation[]>);

    return (
        <aside className="border border-slate-800 rounded-2xl p-5 h-fit">
            <h2 className="text-lg font-semibold mb-4">Configuration</h2>
                <label className="block font-medium mb-1">Preset</label>
                <select
                    className="w-full p-2 border rounded mb-3"
                    value={selectedPreset}
                    onChange={(e) => onPresetChange(e.target.value)}
                >
                    {Object.entries(presets).map(([key, preset]) => (
                        <option key={key} value={key}>
                            {preset.name}
                        </option>
                    ))}
                </select>
                {currentPreset.transformations.length > 0 && (
                    <div className="space-y-4">
                        {Object.entries(groupedTransformations).map(([category, items]) => (
                            <div key={category} className="space-y-2">
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                                    {category}
                                </p>
                                <div className="space-y-2">
                                    {items.map((t: Transformation) => (
                                        <label key={t.key} className="flex items-center gap-3 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                className="h-4 w-4 accent-blue-500"
                                                checked={presetConfig[t.key]}
                                                onChange={(e) => onToggle(t.key, e.target.checked)}
                                            />
                                            <span>{t.label}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
        </aside>
    );
}