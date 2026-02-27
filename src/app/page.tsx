import { Metadata } from "next";
import { QRGenerator } from "@/components/qr/QRGenerator";
import { AdBanner } from "@/components/ads/AdBanner";
import { CheckCircle2, Shield, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Generador de Código QR Gratis - QRLibre",
  description: "Crea códigos QR online totalmente gratis. Sin registro, sin suscripciones engañosas y sin fecha de caducidad. Generador universal para enlaces, WiFi, texto y WhatsApp.",
  openGraph: {
    title: "Generador de Código QR Gratis - QRLibre",
    description: "Crea códigos QR online totalmente gratis. Sin registro y sin caducidad.",
    url: "https://qrlibre.com",
    siteName: "QRLibre",
    locale: "es_ES",
    type: "website",
  },
};

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center w-full">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-primary/5 to-background border-b">
        <div className="container px-4 md:px-6 mx-auto max-w-5xl text-center flex flex-col items-center">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl mb-6">
            Generador de Código QR <span className="text-primary">Gratis</span>
          </h1>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mb-8">
            Crea códigos QR estáticos para URLs, texto libre, WiFi y WhatsApp. Sin registro, sin redirecciones ocultas y sin fechas de caducidad. Lo que generas es tuyo para siempre.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-3xl mt-4 mb-8">
            <div className="flex flex-col items-center p-4 bg-background rounded-lg shadow-sm border">
              <Zap className="h-8 w-8 text-primary mb-2" />
              <h3 className="font-semibold text-sm">Creación Instantánea</h3>
              <p className="text-xs text-muted-foreground text-center mt-1">Generado en tiempo real en tu navegador</p>
            </div>
            <div className="flex flex-col items-center p-4 bg-background rounded-lg shadow-sm border">
              <Shield className="h-8 w-8 text-primary mb-2" />
              <h3 className="font-semibold text-sm">100% Privado</h3>
              <p className="text-xs text-muted-foreground text-center mt-1">No guardamos tus datos ni usamos redirecciones</p>
            </div>
            <div className="flex flex-col items-center p-4 bg-background rounded-lg shadow-sm border">
              <CheckCircle2 className="h-8 w-8 text-primary mb-2" />
              <h3 className="font-semibold text-sm">Sin Caducidad</h3>
              <p className="text-xs text-muted-foreground text-center mt-1">Tus códigos QR funcionarán para siempre</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Generator Section */}
      <section className="w-full py-12 px-4 md:px-6 mx-auto max-w-5xl">
        <AdBanner position="top" />

        <div className="mt-8 mb-16">
          <QRGenerator defaultType="url" />
        </div>
      </section>

      {/* SEO Content Section */}
      <section className="w-full py-16 bg-muted/30 border-t border-b">
        <div className="container px-4 md:px-6 mx-auto max-w-4xl prose prose-neutral dark:prose-invert">
          <h2 className="text-3xl font-bold mb-6">¿Qué es un Generador de Código QR estático?</h2>
          <p>
            Un código QR (Quick Response) es un tipo de código de barras bidimensional que puede almacenar diferentes tipos de información. A diferencia de un generador de código QR dinámico que utiliza redirecciones en servidores de terceros (y que usualmente requiere plataformas de pago), un <strong>generador de código QR estático</strong> incrusta la información directamente en el gráfico generado.
          </p>
          <p>
            En QRLibre, estamos comprometidos con la transparencia. Los códigos que creas aquí son estáticos. Esto significa que la URL, el texto o las credenciales WiFi que ingreses formarán parte indivisible de la imagen. Por tanto, <strong>nunca van a caducar</strong>, no requieren que pagues una suscripción mensual para mantenerlos activos, y son mucho más rápidos de escanear.
          </p>

          <h3 className="text-2xl font-bold mt-10 mb-4">Código QR Estático vs Dinámico</h3>
          <div className="overflow-x-auto my-6">
            <table className="min-w-full border-collapse border rounded-md overflow-hidden bg-background">
              <thead className="bg-muted">
                <tr>
                  <th className="border p-4 text-left font-semibold">Característica</th>
                  <th className="border p-4 text-left font-semibold text-primary">QR Estático (QRLibre)</th>
                  <th className="border p-4 text-left font-semibold text-muted-foreground">QR Dinámico (Otros)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border p-4">¿Caduca?</td>
                  <td className="border p-4 font-medium text-green-600 dark:text-green-400">Nunca</td>
                  <td className="border p-4 text-red-600 dark:text-red-400">Sí, si dejas de pagar</td>
                </tr>
                <tr>
                  <td className="border p-4">¿Requiere registro?</td>
                  <td className="border p-4 font-medium text-green-600 dark:text-green-400">No</td>
                  <td className="border p-4 text-red-600 dark:text-red-400">Casi siempre</td>
                </tr>
                <tr>
                  <td className="border p-4">¿Usa redirecciones?</td>
                  <td className="border p-4 font-medium text-green-600 dark:text-green-400">No (Apunta directo al destino)</td>
                  <td className="border p-4 text-muted-foreground">Sí (Añade latencia y rastreo)</td>
                </tr>
                <tr>
                  <td className="border p-4">¿Se puede editar después de imprimir?</td>
                  <td className="border p-4 text-amber-600 dark:text-amber-500">No (Debes generar uno nuevo)</td>
                  <td className="border p-4 font-medium text-green-600 dark:text-green-400">Sí</td>
                </tr>
                <tr>
                  <td className="border p-4">¿Coste?</td>
                  <td className="border p-4 font-medium text-green-600 dark:text-green-400">100% Gratis</td>
                  <td className="border p-4 text-red-600 dark:text-red-400">Mensualidades caras</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-2xl font-bold mt-10 mb-4">¿Por qué usar QRLibre?</h3>
          <p>
            Cansados de plataformas que ofrecen "pruebas gratis" para luego secuestrar tus códigos QR bloqueándolos tras un muro de pago, hemos desarrollado <strong>QRLibre</strong>. Nuestro objetivo es ofrecerte una herramienta profesional, limpia y sin trucos. Solo necesitas introducir tu información, personalizar los colores si lo deseas, y tu código QR estará listo para descargar en formato PNG de alta calidad o gráficos vectoriales (SVG) ideales para imprenta.
          </p>

          <h2 className="text-3xl font-bold mt-12 mb-6" id="faq">Preguntas Frecuentes (FAQ)</h2>
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" /> ¿Realmente es gratis para siempre?
              </h4>
              <p className="mt-2 text-muted-foreground">
                Sí. Al ser un generador de QR estático, no mantenemos bases de datos con tus enlaces ni requerimos de servidores para redirigir tu tráfico. Por lo tanto, no tenemos costes de mantenimiento por cada QR que generas, lo que nos permite ofrecer el servicio gratis para siempre.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" /> ¿Puedo usar estos códigos QR con fines comerciales?
              </h4>
              <p className="mt-2 text-muted-foreground">
                Totalmente. Eres libre de usar los códigos QR generados aquí en tus menús de restaurante, tarjetas de visita, carteles publicitarios físicos o páginas web sin tener que pagarnos regalías o mencionarnos.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" /> ¿Qué resolución tienen los QR descargados?
              </h4>
              <p className="mt-2 text-muted-foreground">
                Los archivos PNG se generan en alta resolución, perfectos para visualización en pantallas. Si necesitas el código para imprimir en formatos grandes (como vallas publicitarias o cartelería), recomendamos encarecidamente la opción de descarga SVG, ya que los gráficos vectoriales no pierden calidad sin importar cuánto los amplíes.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" /> He impreso mi QR y me he equivocado de enlace, ¿puedo editarlo?
              </h4>
              <p className="mt-2 text-muted-foreground">
                No. Los códigos QR estáticos no se pueden editar una vez creados, porque la información forma el patrón mismo del diseño. Deberás generar un nuevo código QR con el enlace correcto y volverlo a imprimir. Te recomendamos verificar siempre que el código funciona escaneándolo desde tu móvil antes de enviarlo a imprenta.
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
