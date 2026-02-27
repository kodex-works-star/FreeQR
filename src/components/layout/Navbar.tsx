"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { QrCode, Menu, Moon, Sun, Globe } from "lucide-react";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";
import { useI18n } from "@/lib/i18n";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function Navbar() {
    const pathname = usePathname();
    const { theme, setTheme } = useTheme();
    const { lang, setLang, t } = useI18n();
    const [mounted, setMounted] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const navLinks = [
        { href: "/", label: t.nav.home },
        { href: "/qr-whatsapp", label: t.nav.whatsapp },
    ];

    const handleLangToggle = () => {
        setLang(lang === "es" ? "en" : "es");
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto px-4 h-16 max-w-5xl flex items-center justify-between">
                {/* Brand */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="bg-primary text-primary-foreground p-1.5 rounded-lg group-hover:bg-primary/90 transition-colors">
                        <QrCode className="h-5 w-5" />
                    </div>
                    <span className="font-bold text-lg tracking-tight">QRLibre</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-6">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                "text-sm font-medium transition-colors hover:text-primary",
                                pathname === link.href ? "text-primary" : "text-muted-foreground"
                            )}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-1 md:gap-4">
                    {/* Language Toggle */}
                    <button
                        onClick={handleLangToggle}
                        className="p-2 rounded-md hover:bg-muted transition-colors flex items-center gap-2 text-sm font-medium text-muted-foreground"
                        aria-label="Toggle language"
                    >
                        <Globe className="h-4 w-4" />
                        <span className="hidden sm:inline-block">{lang === "es" ? "ES" : "EN"}</span>
                    </button>

                    {/* Theme Toggle */}
                    {mounted && (
                        <button
                            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                            className="p-2 rounded-md hover:bg-muted transition-colors text-muted-foreground"
                            aria-label="Toggle theme"
                        >
                            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                        </button>
                    )}

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="p-2 rounded-md hover:bg-muted transition-colors md:hidden text-muted-foreground"
                        aria-label="Toggle Menu"
                    >
                        <Menu className="h-5 w-5" />
                    </button>
                </div>
            </div>

            {/* Mobile Nav */}
            {mobileOpen && (
                <div className="md:hidden border-t p-4 bg-background">
                    <nav className="flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMobileOpen(false)}
                                className={cn(
                                    "text-sm font-medium transition-colors p-2 rounded-md hover:bg-muted/50",
                                    pathname === link.href ? "text-primary bg-primary/5" : "text-muted-foreground"
                                )}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>
            )}
        </header>
    );
}
