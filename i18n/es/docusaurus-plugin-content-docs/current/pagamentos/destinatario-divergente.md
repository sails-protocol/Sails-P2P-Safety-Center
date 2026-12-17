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
