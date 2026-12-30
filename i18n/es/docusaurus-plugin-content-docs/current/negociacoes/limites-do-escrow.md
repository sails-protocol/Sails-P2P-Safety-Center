---
title: Qué protege y qué no protege el escrow
---
# Qué protege y qué no protege el escrow

El escrow puede establecer condiciones para mover criptoactivos durante una operación. **No controla los bancos, proveedores de pago ni billeteras externos utilizados por las partes.**

## No supongas que escrow significa
- Verificación de la titularidad o del control real de una cuenta o destino de pago externo.
- Confirmación automática de la liquidación definitiva de un pago externo.
- Eliminación del fraude, la coacción, los contracargos o las disputas.
- Recuperación garantizada del dinero enviado a terceros.

## Antes de operar
Confirma los términos y las instrucciones de pago por canales autorizados. Detén la operación ante diferencias y conserva pruebas protegiendo la privacidad.

**Estado:** explicación conceptual. Toda afirmación específica sobre mecanismos de Sails Protocol requiere pruebas verificadas de implementación.

## Diseño de Gen-2 (no disponible en producción)

Registrar una decisión de disputa no mueve fondos por sí solo. En el diseño de Gen-2, la ejecución requiere a la parte favorecida y al menos dos de tres firmantes de la ejecución. Este no es el flujo actual de escrow de Bitcoin. Consulta [seguridad en el arbitraje](../disputas/seguranca-arbitragem.md) para conocer los límites de este diseño.

## Un estado de depósito desconocido no significa que el escrow esté vacío

Si la aplicación no puede verificar un depósito, no vuelvas a enviarlo ni supongas que cancelar o pagar es seguro. Conserva la referencia de la transacción y verifica la red y el estado de la operación mediante el flujo documentado antes de realizar otra acción.

La integración del Market Gen-2 y el firmante separado en el repositorio de referencia ([#1013](https://github.com/sails-protocol/Sails-Protocol/pull/1013), [#1016](https://github.com/sails-protocol/Sails-Protocol/pull/1016)) tiene evidencias limitadas de ensayo en Chromium/regtest para liberación, devolución, apertura de disputas y fallos de lectura del depósito. El ensayo oculta las instrucciones de depósito cuando no puede verificarse. La versión de lanzamiento no permite iniciar estos escrows por política; las pruebas no demostraron uso de fondos reales ni disponibilidad en producción.
