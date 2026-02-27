"use client";

import { useI18n } from "@/lib/i18n";

interface AdBannerProps {
    position: "top" | "bottom" | "footer";
}

export function AdBanner({ position }: AdBannerProps) {
    const { lang } = useI18n();

    // Future implementation of AdSense goes here
    // For MVP, we render a minimal placeholder in dev, or nothing in prod
    // To keep it clean, we render an empty div with min height to avoid CLS (Cumulative Layout Shift)

    if (process.env.NODE_ENV === "production") {
        return <div className="w-full h-[90px] bg-muted/20 flex items-center justify-center text-xs text-muted-foreground my-4 rounded-md">Ad Space ({position})</div>;
    }

    return (
        <div className="w-full flex items-center justify-center bg-muted/30 border border-dashed border-muted-foreground/30 p-4 my-6 rounded-md min-h-[90px]">
            <span className="text-sm font-mono text-muted-foreground">
                [AdBanner - {position}]
            </span>
        </div>
    );
}
