---
title: "Privacidad y transparencia de datos"
---

# Privacidad y transparencia de datos

Esta guía explica la implementación de referencia inspeccionada el 05/12/2026. Es educativa, no una política vigente ni prueba de la configuración en producción.

## Por dónde pasan sus datos

1. **Su dispositivo:** compruebe dónde y cómo su cartera almacena y utiliza sus claves. Proteja sus credenciales de acceso y copias de seguridad verificadas, mantenga el dispositivo seguro y recuerde que un dispositivo desbloqueado o comprometido puede exponer secretos. No presuponga que el almacenamiento, la protección y la recuperación de claves funcionan de la misma manera en carteras y diseños de escrow diferentes.
2. **El nodo:** identidad pública, reputación, ofertas, operaciones, instrucciones de pago, mensajes, pruebas y registros operativos pueden ser necesarios para la coordinación. La identidad por clave pública es seudónima, no anónima.
3. **Otras partes y servicios externos:** contrapartes, revisores autorizados de disputas, servicios de red y almacenamiento de pruebas pueden recibir información pertinente. Los registros públicos de blockchain pueden copiarse y correlacionarse. Los nodos independientes tienen sus propias prácticas.

<PrivacyDataFlow />

## Mensajes y pagos

En el cliente inspeccionado, el cifrado de mensajes es opcional y está desactivado por defecto. Si no está disponible o está desactivado, se envía texto legible; operadores autorizados con acceso a los datos almacenados pueden leerlo. Activar el cifrado no protege mensajes anteriores. Evite detalles sensibles en el chat. Una clave PIX en las instrucciones puede revelar un identificador fiscal, teléfono o correo; el hash de una cuenta de pago no anonimiza otros campos.

## Conexiones externas e IA

El navegador inspeccionado importa Google Fonts, lo que puede revelar IP y datos técnicos. Imágenes externas, servicios blockchain y almacenamiento opcional dependen de la configuración. Un nodo puede habilitar IA local para analizar contenido legible; el procesamiento local sigue siendo tratamiento de datos personales. No suponga que las funciones opcionales están activas ni que una sugerencia automatizada es una decisión final.

## Conservación y derechos

Los registros sirven a fines distintos: participación, conciliación, disputas, seguridad y recuperación. El código inspeccionado no establece eliminación automática de cuenta ni purga general. Los eventos encadenados por hash pueden conservar copias; los datos públicos de blockchain no están bajo control unilateral de eliminación del nodo. Los plazos reales, bases legales y contacto probado para derechos siguen pendientes. No envíe pruebas sensibles a contactos no verificados.

## Protéjase

Comparta solo información necesaria con la contraparte correcta. Compruebe el cifrado antes de enviar, minimice las pruebas y oculte datos irrelevantes de terceros sin alterar la evidencia pertinente. Haga copias seguras y nunca comparta claves privadas o frases de recuperación. Consulte el [borrador de la Política de Privacidad](../../privacy-policy), aún no vigente.

Base: [cliente y protocolo de referencia, db234582](https://github.com/sails-protocol/Sails-Protocol/tree/db234582434039c4e568d114ad9735879378680b). Lectura de código; despliegue y revisión jurídica pendientes.
