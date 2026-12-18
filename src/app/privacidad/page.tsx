import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { empresa } from "@/data/site";

export const metadata: Metadata = {
  title: "Política de privacidad | Maracaibo Tracker",
  description: "Política de privacidad de Maracaibo Tracker.",
};

export default function PrivacidadPage() {
  return (
    <div className="flex flex-1 flex-col">
      <Header prefijo="/" />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12 leading-relaxed">
        <h1 className="mb-2 text-3xl font-bold">Política de privacidad</h1>
        <p className="mb-8 text-sm text-gray-500">Última actualización: 18 de diciembre de 2026</p>

        <p className="mb-6">
          Esta política explica qué datos personales recoge {empresa.nombre} (en adelante, &quot;la aplicación&quot;, &quot;nosotros&quot;), con qué finalidad se utilizan, con quién se comparten (o no), cuánto tiempo se conservan y qué derechos tienes sobre ellos. Al usar la aplicación o nuestra página web, aceptas lo descrito en este documento.
        </p>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold">1. Responsable del tratamiento</h2>
          <p>
            El responsable del tratamiento de tus datos es {empresa.nombre}, con sede en {empresa.ciudad}. Puedes contactarnos en{" "}
            <a href={`mailto:${empresa.correo}`} className="font-medium text-brand-navy underline dark:text-foreground">
              {empresa.correo}
            </a>{" "}
            o por WhatsApp al {empresa.whatsappVisible}.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold">2. Datos que recogemos</h2>

          <h3 className="mb-2 mt-4 font-semibold">Información personal</h3>
          <ul className="list-disc space-y-1 pl-6">
            <li>Nombre</li>
            <li>Dirección de correo electrónico</li>
            <li>Número de teléfono</li>
          </ul>

          <h3 className="mb-2 mt-4 font-semibold">Ubicación</h3>
          <ul className="list-disc space-y-1 pl-6">
            <li>Ubicación aproximada</li>
            <li>Ubicación precisa</li>
          </ul>

          <h3 className="mb-2 mt-4 font-semibold">Fotos y vídeos (opcional)</h3>
          <ul className="list-disc space-y-1 pl-6">
            <li>Fotos</li>
          </ul>

          <h3 className="mb-2 mt-4 font-semibold">Identificadores de dispositivo u otros IDs (opcional)</h3>
          <ul className="list-disc space-y-1 pl-6">
            <li>IDs de dispositivo o de otro tipo</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold">3. Cómo obtenemos tus datos</h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <span className="font-medium">Directamente de ti:</span> cuando creas una cuenta, contratas un plan o nos escribes por WhatsApp o correo.
            </li>
            <li>
              <span className="font-medium">Desde tu dispositivo:</span> cuando concedes un permiso (ubicación, fotos, identificadores) necesario para una función concreta de la aplicación.
            </li>
            <li>
              <span className="font-medium">Automáticamente:</span> de forma limitada, mediante identificadores del dispositivo y estadísticas de uso de la página web (ver sección 9).
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold">4. Finalidad del tratamiento</h2>

          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b">
                <th className="py-2 pr-4 font-semibold">Dato</th>
                <th className="py-2 font-semibold">Finalidad</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-4">Nombre</td>
                <td className="py-2">Funcionalidad de la aplicación, comunicaciones del desarrollador, personalización</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-4">Dirección de correo electrónico</td>
                <td className="py-2">Funcionalidad de la aplicación, comunicaciones del desarrollador, gestión de cuentas</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-4">Número de teléfono</td>
                <td className="py-2">Comunicaciones del desarrollador, personalización, gestión de cuentas</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-4">Ubicación aproximada y precisa</td>
                <td className="py-2">Funcionalidad de la aplicación (seguimiento y localización)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-4">Fotos (opcional)</td>
                <td className="py-2">Funcionalidad de la aplicación</td>
              </tr>
              <tr>
                <td className="py-2 pr-4">IDs de dispositivo u otros IDs (opcional)</td>
                <td className="py-2">Funcionalidad de la aplicación</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold">5. Base para el tratamiento</h2>
          <p>Tratamos tus datos con las siguientes bases:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>La ejecución del servicio que contratas (gestión de cuentas, suscripciones y rastreo).</li>
            <li>Tu consentimiento, que otorgas al aceptar esta política y al conceder permisos en tu dispositivo. Puedes retirarlo en cualquier momento.</li>
            <li>Nuestro interés legítimo en mantener la seguridad del servicio y atender tus consultas.</li>
            <li>El cumplimiento de obligaciones legales cuando sean aplicables.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold">6. Uso de la ubicación</h2>
          <p>
            La ubicación aproximada y precisa se utiliza únicamente para mostrar la posición de los dispositivos de rastreo vinculados a tu cuenta (carros, motos o personas) y para las funciones de localización de la aplicación. No utilizamos tu ubicación con fines publicitarios ni la vendemos.
          </p>
          <p className="mt-3">
            Puedes desactivar el permiso de ubicación en la configuración de tu dispositivo en cualquier momento. Ten en cuenta que, sin este permiso, las funciones de localización no estarán disponibles.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold">7. Fotos e identificadores de dispositivo</h2>
          <p>
            El acceso a fotos es opcional. Solo se utilizan las imágenes que tú decidas seleccionar o subir para una función concreta de la aplicación. No accedemos a tu galería de forma continua.
          </p>
          <p className="mt-3">
            Los identificadores de dispositivo son opcionales y se usan para vincular el dispositivo a tu cuenta y dar soporte a la funcionalidad de la aplicación.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold">8. Compartición de datos</h2>
          <p>
            La aplicación no comparte datos de usuario con terceros. No vendemos, alquilamos ni cedemos tus datos personales a otras empresas u organizaciones con fines comerciales.
          </p>
          <p className="mt-3">
            Solo podríamos revelar datos cuando una autoridad competente lo exija por mandato legal o judicial.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold">9. Cookies y medición de la página web</h2>
          <p>
            Nuestra página web utiliza cookies y tecnologías similares para recordar tus preferencias, como el tema claro u oscuro, y para medir de forma agregada cuántas personas visitan el sitio. Para ello usamos Google Tag Manager. Puedes eliminar o bloquear las cookies desde la configuración de tu navegador; algunas funciones de la página podrían verse afectadas.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold">10. Seguridad</h2>
          <p>
            Los datos están cifrados durante el tránsito. Tus datos se transfieren a través de una conexión segura (HTTPS/TLS). Aplicamos medidas técnicas razonables para proteger la información frente a accesos no autorizados, pérdida o alteración.
          </p>
          <p className="mt-3">
            Ningún sistema es completamente infalible. Si detectamos un incidente que afecte a tus datos, te lo comunicaremos según lo exija la normativa aplicable.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold">11. Conservación</h2>
          <p>
            Conservamos tus datos mientras tengas una cuenta activa o mientras sean necesarios para prestarte el servicio. Después, los eliminamos o los anonimizamos, salvo que la ley nos obligue a conservarlos durante más tiempo (por ejemplo, por razones contables o fiscales).
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold">12. Tus derechos</h2>
          <p>Puedes solicitar en cualquier momento:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>Acceso: saber qué datos tenemos sobre ti.</li>
            <li>Rectificación: corregir datos inexactos o incompletos.</li>
            <li>Supresión: eliminar tus datos cuando ya no sean necesarios.</li>
            <li>Limitación u oposición: restringir o oponerte a determinados tratamientos.</li>
            <li>Portabilidad: recibir tus datos en un formato estructurado.</li>
            <li>Retirada del consentimiento: sin efecto retroactivo sobre lo ya tratado.</li>
          </ul>
          <p className="mt-3">
            Para ejercerlos, escríbenos a{" "}
            <a href={`mailto:${empresa.correo}`} className="font-medium text-brand-navy underline dark:text-foreground">
              {empresa.correo}
            </a>{" "}
            indicando tu nombre y el derecho que deseas ejercer. Podemos pedirte información adicional para verificar tu identidad antes de responder.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold">13. Eliminación de la cuenta</h2>
          <p>
            Puedes solicitar la eliminación de tu cuenta y de los datos asociados escribiéndonos a{" "}
            <a href={`mailto:${empresa.correo}`} className="font-medium text-brand-navy underline dark:text-foreground">
              {empresa.correo}
            </a>{" "}
            desde el mismo correo registrado en la cuenta. Procesaremos la solicitud en un plazo razonable y te confirmaremos cuando esté completada.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold">14. Menores de edad</h2>
          <p>
            La aplicación no está dirigida a menores de 13 años y no recogemos conscientemente datos de menores. Si eres madre, padre o tutor y crees que un menor nos ha facilitado datos personales, contáctanos para eliminarlos.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold">15. Cambios en esta política</h2>
          <p>
            Podemos actualizar esta política para reflejar cambios en la aplicación o en la normativa. Cualquier cambio se publicará en esta misma página con la fecha de la última actualización. Si el cambio es sustancial, te lo comunicaremos por los medios de contacto que tengamos registrados.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold">16. Contacto</h2>
          <p>
            Para cualquier consulta sobre esta política o sobre tus datos, escríbenos a{" "}
            <a href={`mailto:${empresa.correo}`} className="font-medium text-brand-navy underline dark:text-foreground">
              {empresa.correo}
            </a>{" "}
            o por WhatsApp al {empresa.whatsappVisible}.
          </p>
        </section>
      </main>
      <Footer prefijo="/" />
    </div>
  );
}
