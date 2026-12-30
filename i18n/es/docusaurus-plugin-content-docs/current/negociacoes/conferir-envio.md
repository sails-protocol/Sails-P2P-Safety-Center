---
title: Comprueba activo, red, dirección y comisiones
---
# Comprueba activo, red, dirección y comisiones

**Situación:** vas a enviar criptoactivos. Un nombre de activo o una dirección aparentemente correcta no bastan para confirmar que el destinatario acepta el envío por la red seleccionada.

## Antes de depositar en escrow

Conectar una cartera no demuestra que pueda firmar las transacciones exigidas por el escrow ni recuperar el acceso posteriormente. Comprueba los requisitos documentados de firma y recuperación antes de depositar. Mantén tu frase de recuperación en secreto y fuera del Market; nunca la introduzcas en el Market ni la entregues al soporte. Si tienes dudas sobre la compatibilidad o la recuperación, no deposites.

La [UX-024 (PR #941)](https://github.com/sails-protocol/Sails-Protocol/pull/941) registra requisitos de aceptación, no una prueba de disponibilidad en producción.

## Antes de confirmar

1. Verifica el activo exacto, la red de envío y la red aceptada en destino mediante instrucciones autenticadas de la operación y del servicio receptor.
2. Compara la dirección completa en la pantalla de confirmación. No confíes solo en el principio y el final ni en instrucciones cambiadas por mensaje.
3. Si el destino exige memo, tag u otra referencia, consulta las instrucciones oficiales. No inventes un valor ni supongas que todos los destinos requieren el mismo campo.
4. Revisa importe enviado, comisiones e importe esperado en destino. Comprueba el saldo necesario para las comisiones de la cartera.
5. Consulta límites y requisitos de confirmación del servicio. No apliques un número universal de confirmaciones a todas las redes y operaciones.

## Después del envío

Guarda la referencia y verifica el estado en la red correspondiente. La confirmación en red y el abono mostrado por un servicio son comprobaciones distintas. Si el destino no muestra los fondos, aclara la situación antes de repetir el envío.

## Si encuentras un error

Detén nuevos envíos y consulta el soporte oficial de la cartera o servicio. No entregues frases de recuperación a supuestos agentes de recuperación. Una corrección depende de la red, el destino y quién controla las claves; no hay garantía de recuperación.

**Estado:** lista educativa general, no una lista de redes compatibles con Sails ni garantía de validación automática. Verifica comisiones y confirmaciones con la cartera y proveedor utilizados.

## Guías relacionadas

- [Resultados desconocidos](../operacoes/resultado-desconhecido.md)
- [Límites del escrow](./limites-do-escrow.md)

**Fuentes:** [MetaMask: red o dirección incorrecta](https://support.metamask.io/manage-crypto/move-crypto/send/funds-sent-on-wrong-network) — referencia específica de esa cartera; [Bitcoin.org: precauciones y confirmaciones](https://bitcoin.org/en/you-need-to-know) — referencia específica de Bitcoin.

**Revisión editorial:** 2026-10-10.

## Políticas de comisiones firmadas

El repositorio contiene código preparatorio de políticas de comisiones firmadas y verificación previa a la firma en el SDK ([PR #794](https://github.com/sails-protocol/Sails-Protocol/pull/794)). No está activado; las claves de autoridad y la integración siguen pendientes. No presupongas que tu billetera realiza estas comprobaciones automáticamente. Revisa las salidas, comisiones y destinatarios reales antes de firmar.
