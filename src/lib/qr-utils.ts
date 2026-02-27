import QRCode from "qrcode";

export type QRType = "url" | "text" | "wifi" | "whatsapp";

export interface QRData {
    type: QRType;
    // URL & Text
    value?: string;
    // WiFi
    ssid?: string;
    password?: string;
    encryption?: "WPA" | "WEP" | "nopass";
    hidden?: boolean;
    // WhatsApp
    phone?: string;
    message?: string;

    // Customization
    fgColor?: string;
    bgColor?: string;
    size?: number;
    margin?: number;
}

export const generateQRPayload = (data: QRData): string => {
    switch (data.type) {
        case "url":
        case "text":
            return data.value || "";

        case "wifi":
            if (!data.ssid) return "";
            const enc = data.encryption || "WPA";
            const pass = data.password ? `P:${data.password};` : "";
            const hide = data.hidden ? "H:true;" : "";
            return `WIFI:T:${enc};S:${data.ssid};${pass}${hide};`;

        case "whatsapp":
            if (!data.phone) return "";
            // Remove any non-numeric characters from phone except +
            const cleanPhone = data.phone.replace(/[^\d+]/g, "");
            const params = data.message ? `?text=${encodeURIComponent(data.message)}` : "";
            return `https://wa.me/${cleanPhone}${params}`;

        default:
            return "";
    }
};

export const generateQRDataURL = async (data: QRData): Promise<string> => {
    const payload = generateQRPayload(data);
    if (!payload) return "";

    try {
        const url = await QRCode.toDataURL(payload, {
            width: data.size || 300,
            margin: data.margin ?? 4,
            color: {
                dark: data.fgColor || "#000000",
                light: data.bgColor || "#ffffff",
            },
            errorCorrectionLevel: "H", // High to allow logo placement later if needed
        });
        return url;
    } catch (err) {
        console.error("Error generating QR code", err);
        return "";
    }
};
