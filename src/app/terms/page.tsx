import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Términos de Uso - QRLibre",
    description: "Condiciones de uso para el generador de códigos QR estáticos QRLibre. Servicio gratuito, transparente y sin registro.",
};

export default function Terms() {
    return (
        <div className="container px-4 md:px-6 py-12 pb-24 mx-auto max-w-3xl prose prose-neutral dark:prose-invert">
            <h1 className="text-3xl font-bold mb-6">Términos de Uso</h1>

            <p className="text-muted-foreground">Última actualización: Febrero de 2026</p>

            <h2>1. Aceptación de los Términos</h2>
            <p>
                Al acceder y utilizar QRLibre ("Nosotros", "el Servicio"), usted acepta estar sujeto a estos Términos de Uso y todas las leyes y regulaciones aplicables. Si no está de acuerdo con alguno de estos términos, tiene prohibido usar o acceder a este sitio.
            </p>

            <h2>2. Descripción del Servicio</h2>
            <p>
                QRLibre es una herramienta web que permite a los usuarios generar códigos QR (Quick Response) de tipo estático de forma gratuita. Los códigos pueden contener información proporcionada por el usuario como URLs, texto libre, credenciales de WiFi o enlaces a WhatsApp.
            </p>

            <h2>3. Uso Aceptable</h2>
            <p>
                Los usuarios se comprometen a utilizar el Servicio únicamente con fines lícitos. Está terminantemente prohibido usar QRLibre para:
            </p>
            <ul>
                <li>Generar códigos QR que contengan o dirijan a contenido ilegal, difamatorio, obsceno o que promueva el odio y la violencia.</li>
                <li>Distribuir malware, virus, phishing, suplantación de identidad o cualquier otra forma de código malicioso.</li>
                <li>Violaciones de derechos de autor, marcas registradas o cualquier otro derecho de propiedad intelectual de terceros.</li>
            </ul>
            <p>
                Dado que los códigos son estáticos y la generación ocurre en el lado del cliente (en el navegador), nosotros no auditamos sistemáticamente el contenido generado ni podemos desactivar o borrar un código una vez ha sido descargado por el usuario. La responsabilidad civil o legal sobre el destino o contenido del código recae 100% sobre quien lo genera y distribuye.
            </p>

            <h2>4. Ausencia de Garantías (Disclaimer)</h2>
            <p>
                Los materiales y el servicio de QRLibre se proporcionan "tal cual". No otorgamos ninguna garantía, expresa o implícita. Específicamente, aunque nos esforzamos en que los códigos generados adhieran a los estándares internacionales de código de barras bidimensionales, <strong>no garantizamos que todo código generado sea legible por absolutamente todos los dispositivos o aplicaciones de escaneo existentes</strong>, dadas las variaciones en hardware (cámaras) y software de los usuarios finales.
            </p>
            <p>
                Recomendamos encarecidamente a todos los usuarios <strong>escanear y probar exhaustivamente</strong> su código QR generado antes de invertir dinero en su impresión masiva (vallas, folletos, menús, etc.). QRLibre no se hace responsable de daños o perjuicios, directos o indirectos, derivados de errores tipográficos del usuario, fallos de lectura, o cambios en enlaces de destino ocurridos a posteriori.
            </p>

            <h2>5. Disponibilidad del Servicio</h2>
            <p>
                Aunque nuestra intención de mantener este servicio activo y gratuito es total, nos reservamos el derecho de modificar, suspender o discontinuar, temporal o permanentemente, el servicio (o cualquier parte de este) con o sin previo aviso en caso de abuso continuado, falta de recursos del servidor o cambios legislativos.
            </p>
            <p>
                Independientemente del estado de nuestro sitio web, los códigos QR estáticos descargados por los usuarios siempre seguirán funcionando, ya que nosotros no hospedamos ni redireccionamos su contenido final.
            </p>

            <h2>6. Modificaciones de los Términos</h2>
            <p>
                Podemos revisar estos términos de uso para el sitio web en cualquier momento sin previo aviso. Al usar este sitio web, usted acepta estar sujeto a la versión actual de estos Términos de Uso.
            </p>

        </div>
    );
}
