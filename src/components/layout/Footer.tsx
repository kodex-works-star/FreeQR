"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { AdBanner } from "@/components/ads/AdBanner";

export function Footer() {
    const { t } = useI18n();

    return (
        <footer className="w-full border-t bg-background mt-auto">
            <div className="container mx-auto px-4 py-8 max-w-5xl">
                <AdBanner position="footer" />

                <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-8">
                    <p className="text-sm text-muted-foreground text-center md:text-left">
                        {t.common.footerText}
                    </p>
                    <nav className="flex items-center gap-6">
                        <Link
                            href="/privacy"
                            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                            {t.common.privacy}
                        </Link>
                        <Link
                            href="/terms"
                            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                            {t.common.terms}
                        </Link>
                    </nav>
                </div>
            </div>
        </footer>
    );
}
