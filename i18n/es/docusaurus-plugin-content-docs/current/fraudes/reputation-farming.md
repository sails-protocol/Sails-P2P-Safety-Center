---
title: Manipulación de reputación y estafas de salida
---
# Manipulación de reputación y estafas de salida

**Situación:** Un participante construye un historial con operaciones pequeñas y luego propone una operación mucho mayor o inusual.

## Señales de alerta
- Muchas operaciones pequeñas seguidas de un aumento brusco.
- Historial concentrado en pocas contrapartes.
- Presión para evitar límites o cambiar instrucciones.

## Cómo actuar
1. Evalúa el riesgo de la operación actual, no solo la puntuación.
2. Respeta los límites y el proceso de liquidación aplicables.
3. Verifica condiciones extraordinarias y cambios de pago.
4. Detén la operación si el riesgo actual difiere del historial.

## Límites
La reputación no garantiza identidad ni honestidad futura. El análisis de redes Sybil, el decaimiento temporal y la diversidad de contrapartes figuran como planes, no protecciones universales.

Un Vouch es un aval de un participante, no una garantía de identidad o pago. El código de referencia reduce la reputación de quien otorgó el Vouch cuando este se quema. Esto no demuestra que el mecanismo esté habilitado en tu aplicación. [Fuente](https://github.com/sails-protocol/Sails-Protocol/blob/bc834bee153c05bca51ceb1f97ba1daa93fe9a12/src/modules/open-reputation/vouch.service.ts).

**Estado:** orientación educativa general; no constituye una función automática implementada ni una garantía de recuperación.

**Fuente:** [Catálogo de amenazas de Sails Protocol](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/THREAT_MODEL.md).

## Cómo interpretar las estadísticas de disputas

Observa juntos el número de operaciones con disputa y el tamaño del historial. Una operación disputada de dos y cincuenta de cien dan igualmente el 50%, pero los tamaños de las muestras son distintos. Un dato ausente o un historial sin operaciones elegibles no demuestra un historial sin incidentes. Una disputa no prueba por sí sola un fraude ni una resolución en contra del participante.

El repositorio de referencia de Sails añade una medida por operación en la [#1020](https://github.com/sails-protocol/Sails-Protocol/pull/1020), contando una sola vez por participante cada operación elegible completada o disputada. El componente reutilizable del SDK muestra los recuentos junto a la tasa cuando están disponibles ([#1024](https://github.com/sails-protocol/Sails-Protocol/pull/1024)); los nodos antiguos pueden omitir los nuevos campos. Es código integrado, no una prueba de disponibilidad universal ni de preparación para producción.

## Continúa leyendo

- [Presión y amenazas por valoraciones](./pressao-por-avaliacao.md)
