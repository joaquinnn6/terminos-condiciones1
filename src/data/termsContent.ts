const terms = `
TÉRMINOS Y CONDICIONES DE USO
Aplicación Móvil «¿Qué me pongo?»
Versión 1.0 — Vigente desde el 04 de junio de 2026

Al registrarse o utilizar la aplicación, usted acepta los presentes Términos. Si no está de acuerdo, absténgase de usarla.

─────────────────────────────────────
1. RESPONSABLE
─────────────────────────────────────
Desarrollada por Félix Vargas, Raúl Fuenzalida, Pablo Jiménez y Joaquín Contreras, estudiantes de Ingeniería en Informática — Mención Desarrollo de Software, DuocUC sede Viña del Mar, Chile.

─────────────────────────────────────
2. DESCRIPCIÓN DEL SERVICIO
─────────────────────────────────────
«¿Qué me pongo?» permite digitalizar su armario personal, recibir recomendaciones de outfits según el clima de su ubicación y sus preferencias, y funcionar sin conexión a internet (offline-first), sincronizando datos con la nube una vez al día.

─────────────────────────────────────
3. REGISTRO Y CUENTA
─────────────────────────────────────
Para acceder a todas las funciones debe registrarse con correo y contraseña. Al hacerlo declara:
- Ser mayor de 13 años o contar con autorización de su representante legal.
- Proporcionar información veraz y mantener la confidencialidad de sus credenciales.

La autenticación se gestiona mediante tokens JWT con expiración limitada. Las contraseñas se almacenan con hashing irreversible (bcrypt con salt) y no se guardan en texto plano.

─────────────────────────────────────
4. USO PERMITIDO Y PROHIBICIONES
─────────────────────────────────────
La app es de uso personal y no comercial. Queda prohibido:
- Usar la app para fines ilegales o contrarios al orden público.
- Intentar acceder a cuentas de terceros o a la infraestructura del sistema.
- Realizar ingeniería inversa, descompilar o modificar el código fuente.
- Transmitir virus, malware o código malicioso.
- Usar bots o scrapers para recopilar datos.
- Compartir, vender o ceder su cuenta a terceros.

─────────────────────────────────────
5. PRIVACIDAD Y PROTECCIÓN DE DATOS
─────────────────────────────────────
El tratamiento de datos se rige por la Ley N.º 19.628 sobre Protección de la Vida Privada de Chile.

Datos recopilados:
- Correo y contraseña (autenticación).
- Información del armario ingresada voluntariamente por el usuario.
- Coordenadas de ubicación (solo para consultar el clima; no se almacena el historial).
- Preferencias de estilo y perfil de usuario.

Finalidad: exclusivamente prestar las funcionalidades de la app. Los datos no se usan para publicidad ni se comparten con terceros con fines comerciales.

Almacenamiento:
- Local: SQLite (armario) y AsyncStorage (sesión/preferencias), accesibles solo por la app.
- Nube: AWS RDS, restringido a microservicios autorizados. Credenciales gestionadas por AWS Secrets Manager.
- Toda comunicación viaja sobre HTTPS (TLS). Ningún dato sensible viaja en texto plano.

Derechos ARCO (Ley 19.628):
- Acceso: puede solicitar qué datos suyos están almacenados.
- Rectificación: puede corregir datos desde la sección de perfil.
- Cancelación (derecho al olvido): puede eliminar su cuenta y todos sus datos desde la configuración de la app.
- Oposición: puede oponerse al tratamiento en los casos previstos por la ley.

─────────────────────────────────────
6. SERVICIOS DE TERCEROS
─────────────────────────────────────
- OpenWeatherMap: datos climáticos obtenidos diariamente mediante proceso batch (AWS Lambda). El usuario no interactúa directamente con este servicio.
- Firebase Cloud Messaging / AWS SNS: notificaciones push para la recomendación diaria y avisos de sincronización.
- Amazon Web Services: infraestructura de nube (AWS RDS, Lambda, API Gateway).

El uso de estos servicios está sujeto a sus propias políticas, sobre las cuales el Equipo no tiene control directo.

─────────────────────────────────────
7. PROPIEDAD INTELECTUAL
─────────────────────────────────────
El código fuente, diseño, algoritmos y arquitectura son propiedad del Equipo o se usan bajo licencia. El usuario no adquiere ningún derecho de propiedad intelectual por usar la app. Los datos del armario que el usuario ingresa son de su exclusiva propiedad.

─────────────────────────────────────
8. NOTIFICACIONES PUSH
─────────────────────────────────────
Al habilitar las notificaciones, autoriza el envío de:
- Recomendación diaria de vestuario.
- Confirmación de sincronización exitosa.
- Avisos técnicos relevantes.

Puede deshabilitar las notificaciones desde la configuración de su dispositivo. No se usarán para publicidad.

─────────────────────────────────────
9. SINCRONIZACIÓN Y MODO OFFLINE
─────────────────────────────────────
Todos los datos del armario se almacenan localmente y están disponibles sin internet. La sincronización con la nube ocurre una vez al día en segundo plano (o al detectar Wi-Fi), aplicando política last-write-wins en caso de conflicto. Si la sincronización falla, se reintenta automáticamente en el siguiente ciclo sin pérdida de datos locales.

─────────────────────────────────────
10. TRANSPARENCIA ALGORÍTMICA
─────────────────────────────────────
El algoritmo de recomendación usa únicamente los atributos que usted asignó a sus prendas (temporada, estilo) y el clima del día. No existe aprendizaje automático ni caja negra. El usuario tiene control total sobre los datos que alimentan el algoritmo y puede modificarlos en cualquier momento.

─────────────────────────────────────
11. LIMITACIÓN DE RESPONSABILIDAD
─────────────────────────────────────
La app se provee «tal cual» (as is) y en la medida permitida por la ley aplicable. El Equipo no se responsabiliza por:
- Interrupciones derivadas de fallos en AWS, OpenWeatherMap o Firebase.
- Pérdida de datos por fallos del dispositivo del usuario.
- Recomendaciones que el usuario considere inadecuadas.
- Daños directos o indirectos derivados del uso o imposibilidad de uso de la app.

─────────────────────────────────────
12. ELIMINACIÓN DE CUENTAS
─────────────────────────────────────
El Equipo puede suspender o eliminar cuentas por incumplimiento de estos Términos o uso fraudulento. El usuario puede solicitar la eliminación de su cuenta desde la configuración de la app. Todos los datos personales en servidores se eliminarán en un plazo máximo de 30 días calendario, salvo que exista una obligación legal de conservación.

─────────────────────────────────────
13. MODIFICACIONES A LOS TÉRMINOS
─────────────────────────────────────
El Equipo puede modificar estos Términos en cualquier momento. Los cambios se comunicarán mediante notificación push y aviso en la pantalla de inicio. El uso continuado de la app tras la notificación implica aceptación de los nuevos Términos.

─────────────────────────────────────
14. LEGISLACIÓN APLICABLE Y JURISDICCIÓN
─────────────────────────────────────
Estos Términos se rigen por la legislación de la República de Chile (Ley N.º 19.628, Ley N.º 19.496 y Código Civil). Para cualquier controversia las partes se someten a los tribunales de justicia de Viña del Mar, Chile.

─────────────────────────────────────
15. CONTACTO
─────────────────────────────────────
Para consultas o ejercicio de derechos, contáctenos a través de los canales oficiales de la app en App Store o Google Play, o mediante el correo de soporte indicado dentro de la aplicación.

Al usar «¿Qué me pongo?» confirma haber leído y aceptado estos Términos en su totalidad.
`;

export default terms;