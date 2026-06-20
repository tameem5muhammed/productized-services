"use client";
import { useTheme } from "@/context/ThemeContext";
import { ThemeConfig } from "@/types";

const presets: { label: string; config: Partial<ThemeConfig> }[] = [
  { label: "Purple",    config: { primaryColor: "#7C3AED", accentColor: "#F59E0B" } },
  { label: "Blue",      config: { primaryColor: "#2563EB", accentColor: "#10B981" } },
  { label: "Rose",      config: { primaryColor: "#E11D48", accentColor: "#F97316" } },
  { label: "Emerald",   config: { primaryColor: "#059669", accentColor: "#6366F1" } },
  { label: "Slate",     config: { primaryColor: "#475569", accentColor: "#EAB308" } },
];

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex flex-wrap items-center gap-4 p-4 rounded-xl border bg-card text-sm">
      {/* Color presets */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground font-medium">Theme:</span>
        {presets.map(p => (
          <button
            key={p.label}
            onClick={() => setTheme(p.config)}
            title={p.label}
            className="w-6 h-6 rounded-full border-2 transition-transform hover:scale-110"
            style={{
              backgroundColor: p.config.primaryColor,
              borderColor: theme.primaryColor === p.config.primaryColor ? "#fff" : "transparent",
            }}
          />
        ))}
      </div>

      {/* Border radius */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground font-medium">Corners:</span>
        {(["none","sm","md","lg","xl"] as ThemeConfig["borderRadius"][]).map(r => (
          <button
            key={r}
            onClick={() => setTheme({ borderRadius: r })}
            className="px-2 py-0.5 text-xs border rounded transition-colors"
            style={theme.borderRadius === r
              ? { borderColor: theme.primaryColor, color: theme.primaryColor }
              : {}}
          >{r}</button>
        ))}
      </div>

      {/* Card style */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground font-medium">Cards:</span>
        {(["flat","shadow","bordered"] as ThemeConfig["cardStyle"][]).map(s => (
          <button
            key={s}
            onClick={() => setTheme({ cardStyle: s })}
            className="px-2 py-0.5 text-xs border rounded transition-colors"
            style={theme.cardStyle === s
              ? { borderColor: theme.primaryColor, color: theme.primaryColor }
              : {}}
          >{s}</button>
        ))}
      </div>
    </div>
  );
}