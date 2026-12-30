---
title: Destinatario de pago diferente
---
# Destinatario de pago diferente

**Situación:** el banco, proveedor de pagos o billetera muestra un beneficiario o destino diferente de los datos del método de pago previamente registrado o acordado para la operación.

**Antes de enviar:** no confirmes por impulso. Compara las instrucciones originales, comprueba si hubo cambios y suspende la operación si no puedes aclarar la diferencia por un canal confiable.

**Si ya enviaste:** conserva el registro de la transacción, anota la hora y contacta cuanto antes al banco, proveedor de pagos o servicio de billetera correspondiente para conocer los procedimientos disponibles y sigue el proceso de soporte o disputas de la operación.

No confíes únicamente en capturas de pantalla, códigos QR o mensajes fuera del flujo acordado.

**Estado:** orientación general. El escrow de criptoactivos no revierte automáticamente pagos realizados mediante métodos externos.

## Verificación criptográfica del destino

Sails Protocol integró en su repositorio el núcleo de TradeCommitmentV2 y PaymentDestinationDigestV1 ([PR #832](https://github.com/sails-protocol/Sails-Protocol/pull/832), [especificación #816](https://github.com/sails-protocol/Sails-Protocol/pull/816)). El diseño vincula un resumen criptográfico con salt de las instrucciones a los términos firmados. La coincidencia verifica la consistencia con el destino comprometido, no la titularidad de la cuenta ni la recepción. El repositorio de referencia ya contiene rutas autenticadas de compromiso bilateral y una función de verificación del destino en el SDK. El [contrato de la API E25](https://github.com/sails-protocol/Sails-Protocol/blob/bc834bee153c05bca51ceb1f97ba1daa93fe9a12/docs/E25_COMMITMENT_PAIR_API.md) también describe la entrega cifrada de instrucciones sin alternativa en texto claro. Estas evidencias no demuestran integración completa de confirmación o disputa, homologación ni disponibilidad en tu aplicación.

## Si los datos de pago no están visibles

No interpretes la ausencia de instrucciones como autorización para usar un destinatario antiguo o aceptar otro enviado por chat. Comprueba el estado actual de la operación y del escrow en la aplicación oficial antes de continuar. Si no puedes verificar el destino, detén la operación y sigue el proceso documentado de soporte o disputa.

En el repositorio de referencia, la [#1011](https://github.com/sails-protocol/Sails-Protocol/pull/1011) restringe cuándo la contraparte puede leer los datos de pago de la oferta según el estado de la operación y del escrow. También restringe los nuevos avales de cuentas de pago a las contrapartes elegibles de operaciones completadas y sin disputa. Un aval no demuestra la titularidad de la cuenta ni la recepción del pago. Es código integrado, no una prueba de disponibilidad en producción.
