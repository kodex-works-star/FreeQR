"use client";

import { useI18n } from "@/lib/i18n";
import type { QRData, QRType } from "@/lib/qr-utils";

interface QRFormProps {
    data: QRData;
    onChange: (data: Partial<QRData>) => void;
}

export function QRForm({ data, onChange }: QRFormProps) {
    const { t } = useI18n();

    return (
        <div className="flex flex-col gap-6 w-full p-6 bg-card border rounded-xl shadow-sm h-full">
            <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold">{t.form[data.type]}</label>

                {data.type === "url" && (
                    <input
                        type="url"
                        value={data.value || ""}
                        onChange={(e) => onChange({ value: e.target.value })}
                        placeholder={t.fields.urlPlaceholder}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    />
                )}

                {data.type === "text" && (
                    <textarea
                        value={data.value || ""}
                        onChange={(e) => onChange({ value: e.target.value })}
                        placeholder={t.fields.textPlaceholder}
                        rows={5}
                        className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
                    />
                )}

                {data.type === "wifi" && (
                    <div className="flex flex-col gap-4">
                        <div>
                            <label className="text-xs text-muted-foreground mb-1 block">{t.fields.wifiSsid}</label>
                            <input
                                type="text"
                                value={data.ssid || ""}
                                onChange={(e) => onChange({ ssid: e.target.value })}
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            />
                        </div>
                        <div>
                            <label className="text-xs text-muted-foreground mb-1 block">{t.fields.wifiPassword}</label>
                            <input
                                type="password"
                                value={data.password || ""}
                                onChange={(e) => onChange({ password: e.target.value })}
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            />
                        </div>
                        <div>
                            <label className="text-xs text-muted-foreground mb-1 block">{t.fields.wifiEncryption}</label>
                            <select
                                value={data.encryption || "WPA"}
                                onChange={(e) => onChange({ encryption: e.target.value as "WPA" | "WEP" | "nopass" })}
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                                <option value="WPA">WPA/WPA2</option>
                                <option value="WEP">WEP</option>
                                <option value="nopass">Ninguna</option>
                            </select>
                        </div>
                    </div>
                )}

                {data.type === "whatsapp" && (
                    <div className="flex flex-col gap-4">
                        <div>
                            <label className="text-xs text-muted-foreground mb-1 block">{t.fields.waPhone}</label>
                            <input
                                type="tel"
                                value={data.phone || ""}
                                onChange={(e) => onChange({ phone: e.target.value })}
                                placeholder="+34600000000"
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            />
                        </div>
                        <div>
                            <label className="text-xs text-muted-foreground mb-1 block">{t.fields.waMessage}</label>
                            <textarea
                                value={data.message || ""}
                                onChange={(e) => onChange({ message: e.target.value })}
                                placeholder="Hola, me gustaría más información..."
                                rows={3}
                                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none"
                            />
                        </div>
                    </div>
                )}
            </div>

            <div className="border-t pt-6 mt-4 flex gap-4">
                {/* Color Customization */}
                <div className="flex-1">
                    <label className="text-xs font-semibold mb-2 block">{t.fields.colorFg}</label>
                    <div className="flex items-center gap-2">
                        <input
                            type="color"
                            value={data.fgColor || "#000000"}
                            onChange={(e) => onChange({ fgColor: e.target.value })}
                            className="h-8 w-10 p-0 border-0 rounded cursor-pointer"
                        />
                        <span className="text-xs font-mono text-muted-foreground">{data.fgColor || "#000000"}</span>
                    </div>
                </div>

                <div className="flex-1">
                    <label className="text-xs font-semibold mb-2 block">{t.fields.colorBg}</label>
                    <div className="flex items-center gap-2">
                        <input
                            type="color"
                            value={data.bgColor || "#ffffff"}
                            onChange={(e) => onChange({ bgColor: e.target.value })}
                            className="h-8 w-10 p-0 border-0 rounded cursor-pointer"
                        />
                        <span className="text-xs font-mono text-muted-foreground">{data.bgColor || "#ffffff"}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
