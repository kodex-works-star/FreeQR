"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import type { QRData, QRType } from "@/lib/qr-utils";
import { QRForm } from "./QRForm";
import { QRPreview } from "./QRPreview";
import { Link2, Type, Wifi, MessageCircle } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface QRGeneratorProps {
    defaultType?: QRType;
}

export function QRGenerator({ defaultType = "url" }: QRGeneratorProps) {
    const { t } = useI18n();

    const [data, setData] = useState<QRData>({
        type: defaultType,
        fgColor: "#000000",
        bgColor: "#ffffff",
        size: 500,
        margin: 4
    });

    const handleTypeChange = (type: QRType) => {
        setData((prev) => ({
            ...prev,
            type,
            // Reset values when switching types to avoid confusion
            value: "",
            ssid: "",
            password: "",
            phone: "",
            message: ""
        }));
    };

    const handleChange = (updates: Partial<QRData>) => {
        setData((prev) => ({ ...prev, ...updates }));
    };

    const handleClear = () => {
        setData((prev) => ({
            ...prev,
            value: "",
            ssid: "",
            password: "",
            phone: "",
            message: ""
        }));
    };

    const tabs: { id: QRType; label: string; icon: React.ReactNode }[] = [
        { id: "url", label: t.form.url, icon: <Link2 className="w-4 h-4" /> },
        { id: "text", label: t.form.text, icon: <Type className="w-4 h-4" /> },
        { id: "wifi", label: t.form.wifi, icon: <Wifi className="w-4 h-4" /> },
        { id: "whatsapp", label: t.form.whatsapp, icon: <MessageCircle className="w-4 h-4" /> },
    ];

    return (
        <div className="flex flex-col gap-6 w-full max-w-5xl mx-auto">
            {/* Tabs */}
            <div className="flex w-full items-center overflow-x-auto pb-2 gap-2 snap-x hide-scrollbar">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => handleTypeChange(tab.id)}
                        className={cn(
                            "flex items-center gap-2 px-4 py-2.5 rounded-full font-medium text-sm transition-all whitespace-nowrap snap-start",
                            data.type === tab.id
                                ? "bg-primary text-primary-foreground shadow-md"
                                : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                    >
                        {tab.icon}
                        <span>{tab.label}</span>
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left Side: Form */}
                <div className="lg:col-span-7 w-full">
                    <QRForm data={data} onChange={handleChange} />
                </div>

                {/* Right Side: Preview */}
                <div className="lg:col-span-5 w-full sticky top-24">
                    <QRPreview data={data} onClear={handleClear} />
                </div>
            </div>
        </div>
    );
}
