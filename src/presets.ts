import { useState, useEffect } from "react";

export interface Transformation {
    key: string;
    label: string;
    category?: string;
    default: boolean;
}

export interface Preset {
    name: string;
    transformations: Transformation[];
}

export const PresetTransformer = () => {
    const [selectedPresetKey, setSelectedPresetKey] = useState<string>("none");
    const [presetConfig, setPresetConfig] = useState<Record<string, boolean>>({});

    const currentPreset = presets[selectedPresetKey] || presets.none;

    useEffect(() => {
        const initialConfig: Record<string, boolean> = {};
        currentPreset.transformations.forEach((t) => {
            initialConfig[t.key] = t.default;
        });

        setPresetConfig(initialConfig);
    }, [selectedPresetKey]);

    const onToggle = (key: string, isChecked: boolean) => {
        setPresetConfig((prev) => ({
            ...prev,
            [key]: isChecked,
        }));
    };

    return {
        selectedPreset: selectedPresetKey,
        presetConfig,
        onPresetChange: setSelectedPresetKey,
        onToggle
    }
};

export const presets: Record<string, Preset> = {
    none: { 
        name: "None", 
        transformations: [], 
    },
    aiSafe: {
        name: "AI Safe",
        transformations: [
            { key: "stripLink", label: "Strip Link", category: "HTML", default: true },
            { key: "stripClass", label: "Strip Class", category: "HTML", default: true },
        ],
    },
    generalSecurity: {
        name: "General Security",
        transformations: [
            { key: "stripEmail", label: "Strip Email", default: true },
        ],
    },
    custom: {
        name: "Custom",
        transformations: [
            { key: "stripLink", label: "Strip Link", category: "HTML", default: false },
            { key: "stripClass", label: "Strip Class", category: "HTML", default: false },
            { key: "stripEmail", label: "Strip Email", category: "general", default: false },
        ],
    },
};