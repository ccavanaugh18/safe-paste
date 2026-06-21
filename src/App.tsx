import { useState, useEffect } from "react";
import ConfigPanel from "./components/ConfigPanel";
import InputPanel from "./components/InputPanel";
import OutputPanel from "./components/OutputPanel";
import { presets } from "./presets";
import safePasteLogo from './assets/safe-paste-logo.png';

import { stripHref, stripClass, stripEmail } from "./transformations";

const transformationMap: Record<string, (text: string) => string> = {
    stripLink: stripHref,
    stripClass: stripClass,
    stripEmail: stripEmail,
};

export default function App() {
    const [selectedPreset, setSelectedPreset] = useState("none");
    const [presetConfig, setPresetConfig] = useState<Record<string, boolean>>({});
    const [input, setInput] = useState("");
    const [output, setOutput] = useState("");

    useEffect(() => {
        const preset = presets[selectedPreset];
        const initialConfig: Record<string, boolean> = {};
        preset.transformations.forEach((t) => {
            initialConfig[t.key] = t.default;
        });
        setPresetConfig(initialConfig);
    }, [selectedPreset]);

    useEffect(() => {
        const activeKeys = Object.entries(presetConfig)
            .filter(([_, enabled]) => enabled)
            .map(([key]) => key);

        const result = activeKeys.reduce((acc, key) => transformationMap[key](acc), input);
        setOutput(result);
    }, [input, presetConfig]);

    const handleToggle = (key: string, enabled: boolean) => {
        setPresetConfig((prev) => ({ ...prev, [key]: enabled }));
    };

    return (
        <div className="relative min-h-screen text-slate-950 flex items-center justify-center p-6">
            <div className="w-full max-w-[1600px]">
                <div className="absolute top-12 left-12">
                    <img src={safePasteLogo} alt="PasteSafe Logo" className="h-15 w-auto" />
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-8 pt-16">
                    <ConfigPanel
                        selectedPreset={selectedPreset}
                        presetConfig={presetConfig}
                        onPresetChange={setSelectedPreset}
                        onToggle={handleToggle}
                    />
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <InputPanel value={input} onChange={setInput} />
                        <OutputPanel value={output} />
                    </div>
                </div>
            </div>
        </div>
    );
}