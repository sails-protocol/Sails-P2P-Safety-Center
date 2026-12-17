---
title: Liquidez falsa y ofertas demasiado buenas
---
# Liquidez falsa y ofertas demasiado buenas

**Situación:** Una oferta P2P muestra precio o volumen muy atractivo, pero no tiene un historial verificable equivalente.

## Señales de alerta
- Precio muy distinto de ofertas comparables.
- Gran volumen anunciado sin historial confiable.
- Solicitud de adelanto o liquidación fuera de escrow.

## Cómo actuar
1. Compara precios, límites, comisiones y métodos de pago.
2. Consulta el historial sin tratarlo como garantía.
3. Verifica la liquidación real que ofrece la aplicación.
4. No transfieras fondos fuera del flujo acordado por urgencia.

## Límites
Una oferta no demuestra disponibilidad real. No debe suponerse implementada la detección automática de liquidez falsa.

**Estado:** orientación educativa general; no constituye una función automática implementada ni una garantía de recuperación.

**Fuente:** [Catálogo de amenazas de Sails Protocol](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/THREAT_MODEL.md).

La implementación de referencia verifica que la declaración firmada de capacidad corresponda a la revisión aceptada de la oferta y reserva capacidad cuando se completa el compromiso bilateral. La capacidad declarada no demuestra saldo en la billetera, depósito exitoso ni liquidación. La disponibilidad en producción no está demostrada. [Contrato de la API E25](https://github.com/sails-protocol/Sails-Protocol/blob/bc834bee153c05bca51ceb1f97ba1daa93fe9a12/docs/E25_COMMITMENT_PAIR_API.md).
