---
id: seguranca-arbitragem
slug: /seguranca-arbitragem
title: "Seguridad en arbitraje: límites y responsabilidades"
sidebar_position: 10
---

# Seguridad en arbitraje: límites y responsabilidades

Un árbitro puede ayudar a evaluar una disputa, pero no verifica automáticamente la liquidación bancaria, no revierte transferencias ni garantiza recuperar fondos.

## Antes de aceptar un arbitraje
- Confirma el canal y la identidad en la interfaz oficial, no solo mediante mensajes privados.
- Comprende qué pruebas puedes consultar y qué facultades de decisión existen realmente.
- No prometas resultados ni solicites pagos a cuentas ajenas a la operación.

## Durante una disputa
- Conserva registros originales y horarios; oculta datos personales irrelevantes.
- Distingue hechos verificables de capturas, afirmaciones e interpretaciones.
- Declara conflictos de interés y evita acuerdos privados con las partes.

## Una decisión no equivale a una liquidación concluida
- Comprueba por separado la decisión registrada y el estado de la liquidación en la interfaz oficial.
- Una decisión arbitral no demuestra por sí sola que se hayan reunido las firmas necesarias ni que se haya completado una transferencia.
- Si la ejecución sigue siendo incierta, utiliza el proceso documentado de soporte o conciliación. No supongas que ha fallado ni autorices un pago duplicado solo porque falta la confirmación.

## Diseño de Gen-2 — decisión y ejecución

En el diseño de Gen-2, una persona designada decide la disputa. Registrar la decisión, por sí solo, no mueve los fondos. Para ejecutarla, la parte favorecida y al menos dos de los tres firmantes de la ejecución deben firmar. Estos firmantes verifican la decisión y el destino de los fondos, pero no votan sobre quién tiene razón.

El proceso puede continuar si un firmante no está disponible, siempre que se obtengan todas las demás firmas requeridas. Esto no corrige una decisión errónea o maliciosa. La independencia de los firmantes aún no ha sido demostrada. Gen-2 no está disponible en producción.

Este diseño es independiente del flujo actual de escrow de Bitcoin.

## Separación de roles y evidencias actuales

La implementación de referencia ahora comprueba identidades de participantes distintas entre comprador, vendedor, titular de la clave de decisión y operadores del escrow en las etapas aplicables anteriores al depósito ([#1015](https://github.com/sails-protocol/Sails-Protocol/pull/1015)). Identidades registradas diferentes no demuestran que personas u organizaciones distintas las controlen. El ensayo Gen-2 documentado en la [#1016](https://github.com/sails-protocol/Sails-Protocol/pull/1016) incluye la apertura de disputas y decisiones activadas por las pruebas; no se demostró decidir la disputa desde la propia pantalla del árbitro. Son resultados limitados al repositorio y a regtest, no un servicio de arbitraje en producción.

## Si un árbitro actúa de mala fe
Registra el incidente por el canal formal disponible. No supongas que la elección, la garantía, la penalización o la retirada del colateral están implementadas sin una política aprobada y evidencia técnica en producción.

## Límites y privacidad
Esta es orientación educativa, no una especificación operativa de arbitraje de Sails Protocol. El escrow de criptoactivos no demuestra la liquidación de pagos fiduciarios.

**Clasificación:** Orientación general. No afirma que existan mecanismos implementados de selección, colateral o sanción de árbitros.
