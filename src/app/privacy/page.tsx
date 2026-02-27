import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Política de Privacidad - QRLibre",
    description: "Nuestra política de privacidad es sencilla: No almacenamos datos.",
};

export default function Privacy() {
    return (
        <div className="container px-4 md:px-6 py-12 pb-24 mx-auto max-w-3xl prose prose-neutral dark:prose-invert">
            <h1 className="text-3xl font-bold mb-6">Política de Privacidad</h1>

            <p className="text-muted-foreground">Última actualización: Febrero de 2026</p>

            <h2>Nuestra Filosofía</h2>
            <p>
                En QRLibre, creemos en la privacidad por diseño. Esta política está escrita en lenguaje humano, sin jerga legal complicada, para que entiendas exactamente cómo funciona nuestro generador.
            </p>

            <h2>1. Recopilación de Datos Personales</h2>
            <p>
                <strong>No recopilamos ni almacenamos ningún dato personal de los usuarios.</strong>
            </p>
            <ul>
                <li>Los códigos QR se generan usando procesos en el cliente (en tu navegador) o de manera volátil ("al vuelo").</li>
                <li>No requerimos registro.</li>
                <li>No te pedimos correo electrónico, nombre o tarjeta de crédito.</li>
                <li>La información que introduces en el generador (ejemplo: enlaces, redes WiFi, teléfonos de WhatsApp) se utiliza momentáneamente para crear la imagen PNG/SVG del código QR y luego se desecha.</li>
                <li>Nunca guardamos los datos que incrustas en tus códigos QR en nuestras bases de datos. No tenemos bases de datos para usuarios.</li>
            </ul>

            <h2>2. Redirecciones y Seguimiento (Tracking)</h2>
            <p>
                Al promover únicamente un generador <strong>estático</strong>:
            </p>
            <ul>
                <li>No utilizamos acortadores de URL propios que registren clics.</li>
                <li>No hacemos tracking de las personas que escanean los códigos QR que tú generas. El código apunta directamente y sin intermediarios al enlace que nos proporcionaste originalemente.</li>
            </ul>

            <h2>3. Cookies y Almacenamiento Local</h2>
            <p>
                Solo utilizamos el almacenamiento estrictamente necesario para el funcionamiento y configuración visual de la aplicación:
            </p>
            <ul>
                <li><strong>Tema visual:</strong> Preferencia de modo oscuro o claro de la interfaz.</li>
                <li><strong>Idioma:</strong> Tu preferencia de idioma (español o inglés).</li>
            </ul>
            <p>Todo esto se almacena localmente en tu propio dispositivo (localStorage) y nunca se envía a un servidor remoto.</p>

            <h2>4. Enlaces a Terceros / Anuncios</h2>
            <p>
                Nuestro sitio puede contener publicidad de terceros (por ejemplo, Google AdSense) para mantener los costes de operación gratuitos para ti. Estos proveedores de publicidad pueden usar tecnologías como cookies propias para mostrar anuncios relevantes. Sin embargo, esto no afecta el código QR que generas ni expone los enlaces que incluyes en tu código.
            </p>

            <h2>5. Cambios en esta Política</h2>
            <p>
                Dado que nuestro servicio es altamente estático y simple, no prevemos grandes cambios en esta política. Si en el futuro añadimos funcionalidades Premium que requieran backend, se modificarán estos términos en consecuencia y se informará debidamente a la comunidad.
            </p>

            <p className="mt-12 text-center text-sm text-muted-foreground font-medium">
                QRLibre es un proyecto creado para proveer valor real y útil, libre de engaños comerciales.
            </p>
        </div>
    );
}
