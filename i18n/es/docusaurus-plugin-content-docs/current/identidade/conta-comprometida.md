---
title: Sospecha de cuenta comprometida
---
# Sospecha de cuenta comprometida

**Situación:** detectas cambios en los datos, métodos de pago o mensajes que no reconoces.

## Primeras medidas
1. Detén las operaciones sospechosas si puedes hacerlo con seguridad.
2. Accede al servicio mediante una dirección o aplicación conocida, no por enlaces recibidos en mensajes.
3. Revoca sesiones y credenciales comprometidas mediante los controles realmente disponibles.
4. Protege tu billetera y cuentas financieras siguiendo los procedimientos oficiales de cada proveedor.
5. Conserva pruebas relevantes sin publicar datos personales ni secretos de autenticación.

**Atención:** eliminar un método de pago de la interfaz no significa necesariamente revocar permisos ya concedidos ni modificar operaciones en curso. Verifica las garantías reales del servicio.

**Estado:** orientación general; no se afirma que exista una función implementada de revocación entre aplicaciones.

## Revocar permisos no equivale a revertir una transacción

Según la política de capacidades aprobada, un permiso revocado o vencido no puede autorizar un nuevo compromiso de ejecución. Otro permiso independientemente válido aún puede autorizar la operación sin cambios. La revocación posterior al registro duradero de la autorización de ejecución no cancela automáticamente la operación ni revierte una transferencia. Comprueba el estado real de la operación antes de intentar otro pago. La implementación de referencia tiene una comprobación de ejecución condicionada a la configuración; esto no demuestra disponibilidad en producción ni revocación universal de sesiones. [ADR-004](https://github.com/sails-protocol/Sails-Protocol/blob/bc834bee153c05bca51ceb1f97ba1daa93fe9a12/docs/adr/ADR-004-capability-grant-temporal-authority.md).

## Cerrar sesión no demuestra que se haya revocado

Cerrar la aplicación, borrar los datos locales o cerrar sesión en un dispositivo no demuestra por sí solo que el servidor haya invalidado la sesión comprometida o cerrado conexiones que ya estaban abiertas. Usa los controles documentados de revocación de sesión si están disponibles, confirma el resultado y ponte en contacto con el servicio por un canal oficial si no puedes verificar la revocación. Desde un dispositivo de confianza, revisa las sesiones activas y las operaciones en curso cuando existan esos controles. No compartas tokens de sesión, contraseñas ni frases de recuperación de la cartera con nadie.

**Límite de la implementación de referencia de Sails:** la [PR #838](https://github.com/sails-protocol/Sails-Protocol/pull/838), integrada en el repositorio, aborda la admisión de nuevas conexiones WebSocket; no cierra una conexión ya abierta cuando finaliza la sesión subyacente. La revocación en el servidor y las medidas pendientes se gestionan en la [issue #312](https://github.com/sails-protocol/Sails-Protocol/issues/312). Esto no demuestra disponibilidad en producción ni la revocación de todas las sesiones de la cuenta.
