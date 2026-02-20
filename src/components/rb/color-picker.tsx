"use client";

import React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const COLORS = [
    { name: "Teal", value: "hsl(168, 60%, 40%)", bg: "bg-[hsl(168,60%,40%)]" },
    { name: "Navy", value: "hsl(220, 60%, 35%)", bg: "bg-[hsl(220,60%,35%)]" },
    { name: "Burgundy", value: "hsl(345, 60%, 35%)", bg: "bg-[hsl(345,60%,35%)]" },
    { name: "Forest", value: "hsl(150, 50%, 30%)", bg: "bg-[hsl(150,50%,30%)]" },
    { name: "Charcoal", value: "hsl(0, 0%, 25%)", bg: "bg-[hsl(0,0%,25%)]" },
];

interface ColorPickerProps {
    selectedColor: string;
    onSelect: (color: string) => void;
}

export function ColorPicker({ selectedColor, onSelect }: ColorPickerProps) {
    return (
        <div className="flex gap-3">
            {COLORS.map((color) => {
                const isSelected = selectedColor === color.value;
                return (
                    <button
                        key={color.name}
                        onClick={() => onSelect(color.value)}
                        className={cn(
                            "h-8 w-8 rounded-full flex items-center justify-center transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2",
                            color.bg,
                            isSelected ? "ring-2 ring-offset-2 ring-slate-900" : "ring-transparent"
                        )}
                        title={color.name}
                        aria-label={`Select ${color.name}`}
                    >
                        {isSelected && <Check className="h-4 w-4 text-white" />}
                    </button>
                );
            })}
        </div>
    );
}
