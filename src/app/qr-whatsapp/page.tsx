import { Metadata } from "next";
import { QRGenerator } from "@/components/qr/QRGenerator";
import { AdBanner } from "@/components/ads/AdBanner";
import { CheckCircle2, MessageCircle, Link, PhoneIncoming, MessageSquareText } from "lucide-react";
import NextLink from "next/link";

export const metadata: Metadata = {
    title: "Generador de Código QR para WhatsApp Gratis - QRLibre",
    description: "Crea códigos QR online para WhatsApp totalmente gratis. Genera un enlace directo a tu número de WhatsApp con un mensaje predeterminado. Sin registro y sin caducidad.",
    openGraph: {
        title: "Generador de Código QR para WhatsApp Gratis - QRLibre",
        description: "Crea códigos QR online para WhatsApp totalmente gratis. Genera un enlace directo a tu número con un mensaje predeterminado.",
        url: "https://qrlibre.com/qr-whatsapp",
        siteName: "QRLibre",
        locale: "es_ES",
        type: "website",
    },
};

export default function WhatsAppQR() {
    return (
        <div className="flex flex-col items-center justify-center w-full">
            {/* Hero Section */}
            <section className="w-full py-12 md:py-24 bg-gradient-to-b from-green-50 to-background dark:from-green-950/20 border-b">
                <div className="container px-4 md:px-6 mx-auto max-w-5xl text-center flex flex-col items-center">
                    <div className="bg-green-100 dark:bg-green-900 p-3 rounded-full mb-6">
                        <MessageCircle className="h-10 w-10 text-green-600 dark:text-green-400" />
                    </div>
                    <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl mb-6">
                        Generador de QR para <span className="text-green-600 dark:text-green-400">WhatsApp</span>
                    </h1>
                    <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mb-8">
                        Permite que tus clientes te contacten por WhatsApp con un solo escaneo. Crea códigos QR estáticos para iniciar conversaciones automáticamente. Totalmente gratis, sin registros, sin redirecciones y sin caducidad.
                    </p>
                </div>
            </section>

            {/* Main Generator Section */}
            <section className="w-full py-12 px-4 md:px-6 mx-auto max-w-5xl">
                <AdBanner position="top" />

                <div className="mt-8 mb-16">
                    <QRGenerator defaultType="whatsapp" />
                </div>
            </section>

            {/* SEO Content Section */}
            <section className="w-full py-16 bg-muted/30 border-t border-b">
                <div className="container px-4 md:px-6 mx-auto max-w-4xl prose prose-neutral dark:prose-invert">
                    <h2 className="text-3xl font-bold mb-6 text-center">Cómo optimizar tu contacto con códigos QR de WhatsApp</h2>

                    <div className="grid md:grid-cols-2 gap-8 my-10">
                        <div>
                            <h3 className="text-xl font-semibold flex items-center gap-2 mb-4">
                                <Link className="h-5 w-5 text-primary" /> ¿Qué es un QR de WhatsApp?
                            </h3>
                            <p className="text-muted-foreground">
                                Es un código de barras bidimensional (QR) que contiene un enlace estructurado (API de WhatsApp). Cuando un usuario lo escanea con la cámara de su móvil, su dispositivo abre automáticamente la aplicación de WhatsApp e inicia un chat con tu número de teléfono. Incluso puedes preconfigurar un mensaje de saludo, ahorrándole al cliente la frustración de buscar qué decirte.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold flex items-center gap-2 mb-4">
                                <PhoneIncoming className="h-5 w-5 text-green-600" /> Beneficios para tu Negocio
                            </h3>
                            <ul className="text-muted-foreground list-disc pl-5">
                                <li><strong>Reduce la fricción:</strong> Ya no tienen que añadirte manualmente a su agenda.</li>
                                <li><strong>Incrementa conversiones:</strong> Una menor barrera de entrada se traduce en más consultas.</li>
                                <li><strong>Pre-cualifica clientes:</strong> Puedes usar diferentes QR con mensajes distintos para saber desde qué producto te escriben.</li>
                            </ul>
                        </div>
                    </div>

                    <p>
                        En QRLibre, estamos comprometidos con la transparencia. Al igual que con <NextLink href="/" className="text-primary hover:underline">nuestro generador general</NextLink>, los códigos que creas aquí son estáticos. No hay intermediarios midiendo tus clics ni requiriendo pagos mensuales para mantener el enlace activo. Cien por ciento directo, cien por ciento tuyo.
                    </p>

                    <h3 className="text-2xl font-bold mt-12 mb-6">Casos de Uso Comunes</h3>

                    <div className="grid sm:grid-cols-2 gap-6 my-8">
                        <div className="bg-background border p-6 rounded-lg shadow-sm">
                            <h4 className="font-semibold text-lg flex items-center gap-2 mb-3">
                                <MessageSquareText className="h-5 w-5 text-blue-500" /> Hostelería y Menús
                            </h4>
                            <p className="text-sm text-muted-foreground">
                                Si ofreces comida para llevar o reservas de mesa a través de WhatsApp. Puedes crear un código que al escanearse diga: <em>"Hola, me gustaría hacer un pedido para recoger"</em>. Imprímelo en flyers o carteles.
                            </p>
                        </div>

                        <div className="bg-background border p-6 rounded-lg shadow-sm">
                            <h4 className="font-semibold text-lg flex items-center gap-2 mb-3">
                                <MessageSquareText className="h-5 w-5 text-purple-500" /> Soporte Técnico
                            </h4>
                            <p className="text-sm text-muted-foreground">
                                Si vendes hardware o electrodomésticos, puedes pegar un código QR detrás de tus productos. Si el cliente tiene un problema, escanea el código y envía un mensaje predeterminado con el número de serie.
                            </p>
                        </div>

                        <div className="bg-background border p-6 rounded-lg shadow-sm">
                            <h4 className="font-semibold text-lg flex items-center gap-2 mb-3">
                                <MessageSquareText className="h-5 w-5 text-amber-500" /> Inmobiliarias
                            </h4>
                            <p className="text-sm text-muted-foreground">
                                Si estás vendiendo varios pisos, puedes colocar carteles físicos ("Se Vende") con un QR exclusivo para ese piso. El mensaje predeterminado podría ser: <em>"Hola, quisiera información sobre el piso en la Calle Mayor, 15."</em>
                            </p>
                        </div>

                        <div className="bg-background border p-6 rounded-lg shadow-sm">
                            <h4 className="font-semibold text-lg flex items-center gap-2 mb-3">
                                <MessageSquareText className="h-5 w-5 text-red-500" /> Tarjetas de Presentación
                            </h4>
                            <p className="text-sm text-muted-foreground">
                                Sustituye tu número de teléfono impreso en texto por un QR moderno. El cliente escaneará tu tarjeta y tendrá la conversación iniciada en segundos, guardando así tu contacto automáticamente.
                            </p>
                        </div>
                    </div>

                    <h2 className="text-3xl font-bold mt-12 mb-6" id="faq">Preguntas Frecuentes (FAQ) sobre el QR de WhatsApp</h2>
                    <div className="space-y-6">
                        <div>
                            <h4 className="text-lg font-semibold flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" /> ¿Funciona en WhatsApp Business?
                            </h4>
                            <p className="mt-2 text-muted-foreground">
                                Sí. Los enlaces (api.whatsapp.com o wa.me) son universales. Si el usuario que escanea el código tiene instalada la aplicación, esta abrirá un chat tanto si tu número es de una cuenta estándar como si es de Business.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" /> ¿Tengo que incluir el código del país (+34, +52, etc)?
                            </h4>
                            <p className="mt-2 text-muted-foreground">
                                Absolutamente. Es obligatorio y crítico. Sin el prefijo o código internacional de país, el enlace que se genera será inválido y no encontrará tu cuenta en WhatsApp, porque a nivel internacional todos los números deben estar estandarizados.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" /> ¿Qué pasa si el cliente escanea el código pero NO tiene WhatsApp instalado?
                            </h4>
                            <p className="mt-2 text-muted-foreground">
                                Cuando el cliente lo escanee, su navegador intentará abrir la página de redirección de WhatsApp WEB. Si está en un ordenador o móvil sin la app instalada, la propia página de WhatsApp le pedirá que instale la aplicación o accederá a WhatsApp Web si está usando un ordenador de sobremesa (desktop).
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <div className="w-full max-w-5xl mx-auto px-4 py-8">
                <AdBanner position="bottom" />
            </div>
        </div>
    );
}
