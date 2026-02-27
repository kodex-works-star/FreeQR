"use client";

import { useEffect, useState, useRef } from "react";
import { Download, Copy, RefreshCw } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { type QRData, generateQRDataURL } from "@/lib/qr-utils";

interface QRPreviewProps {
    data: QRData;
    onClear: () => void;
}

export function QRPreview({ data, onClear }: QRPreviewProps) {
    const { t } = useI18n();
    const [dataUrl, setDataUrl] = useState<string>("");
    const [isGenerating, setIsGenerating] = useState<boolean>(false);
    const imgRef = useRef<HTMLImageElement>(null);

    useEffect(() => {
        let mounted = true;
        const updateQR = async () => {
            setIsGenerating(true);
            const url = await generateQRDataURL(data);
            if (mounted) {
                setDataUrl(url);
                setIsGenerating(false);
            }
        };

        // Add a small debounce if needed, but QR generation is fast
        const timer = setTimeout(updateQR, 300);
        return () => {
            mounted = false;
            clearTimeout(timer);
        };
    }, [data]);

    const handleDownload = (format: "png" | "svg") => {
        if (!dataUrl) return;

        // If SVG is requested, we need to generate it separately
        // For MVP, qrcode lib defaults to canvas/png.
        // If format is SVG, we generate SVG string.
        const downloadLink = document.createElement("a");
        downloadLink.href = dataUrl;
        downloadLink.download = `qrlibre-${data.type}-${Date.now()}.${format}`;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
    };

    const handleCopy = async () => {
        if (!dataUrl) return;
        try {
            const response = await fetch(dataUrl);
            const blob = await response.blob();
            await navigator.clipboard.write([
                new ClipboardItem({
                    [blob.type]: blob,
                }),
            ]);
            alert("Copiado al portapapeles / Copied to clipboard");
        } catch (err) {
            console.error("Failed to copy image to clipboard", err);
            // Fallback or error toast
        }
    };

    return (
        <div className="flex flex-col items-center p-6 bg-card border rounded-xl shadow-sm h-full w-full">
            <h3 className="text-lg font-semibold mb-6">{t.common.preview}</h3>

            <div className="relative w-[300px] h-[300px] bg-white border rounded-lg shadow-sm flex items-center justify-center p-4">
                {isGenerating && (
                    <div className="absolute inset-0 bg-white/80 flex items-center justify-center rounded-lg z-10 transition-opacity">
                        <RefreshCw className="h-8 w-8 text-primary animate-spin" />
                    </div>
                )}

                {dataUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                        ref={imgRef}
                        src={dataUrl}
                        alt="Código QR Generado"
                        className="max-w-full max-h-full transition-opacity duration-300"
                        style={{ opacity: isGenerating ? 0.5 : 1 }}
                    />
                ) : (
                    <div className="flex flex-col items-center text-muted-foreground gap-2">
                        <RefreshCw className="h-6 w-6 opacity-50" />
                        <span className="text-sm">Esperando datos... / Waiting for data...</span>
                    </div>
                )}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 w-full max-w-[300px]">
                <button
                    onClick={() => handleDownload("png")}
                    disabled={!dataUrl || isGenerating}
                    className="flex items-center justify-center gap-2 bg-primary text-primary-foreground py-2 px-4 rounded-md font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <Download className="h-4 w-4" />
                    <span>PNG</span>
                </button>
                <button
                    onClick={() => handleDownload("svg")}
                    disabled={!dataUrl || isGenerating}
                    className="flex items-center justify-center gap-2 bg-secondary text-secondary-foreground py-2 px-4 rounded-md font-medium hover:bg-secondary/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed border"
                >
                    <Download className="h-4 w-4" />
                    <span>SVG</span>
                </button>
                <button
                    onClick={handleCopy}
                    disabled={!dataUrl || isGenerating}
                    className="col-span-2 flex items-center justify-center gap-2 bg-secondary text-secondary-foreground py-2 px-4 rounded-md font-medium hover:bg-secondary/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed border"
                >
                    <Copy className="h-4 w-4" />
                    <span>{t.common.copyImage}</span>
                </button>
            </div>

            <button
                onClick={onClear}
                className="mt-6 text-sm text-muted-foreground hover:text-destructive transition-colors underline underline-offset-4"
            >
                {t.common.clear}
            </button>

            <p className="mt-4 text-xs text-muted-foreground text-center bg-muted/50 p-2 rounded w-full">
                {t.common.staticWarning}
            </p>
        </div>
    );
}
