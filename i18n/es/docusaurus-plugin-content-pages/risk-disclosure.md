---
title: "Divulgación de Riesgos — Interfaces operadas por Sails"
---

**VISTA PREVIA PARA REVISIÓN — NO VIGENTE. Borrador público para información y revisión; no constituye términos vinculantes ni política de privacidad vigente. No se solicita aceptación. La revisión jurídica y los datos del operador siguen pendientes.**

**Candidato a revisión v0.7 — no vigente.** Se aplica únicamente a los servicios efectivamente ofrecidos por el Operador identificado. Complementa, sin sustituir, los Términos de Uso, la Política de Privacidad ni las protecciones legales obligatorias.

## Antes de negociar
Compruebe el activo, red, importe, destino, instrucciones de pago, comisiones, modelo de liquidación, firmas exigidas y procedimiento de disputa. No continúe si la interfaz no puede establecer estos hechos. Nunca envíe fondos reales a un entorno de prueba.

## Riesgos materiales
- **Contraparte y pago:** el fraude, suplantación de identidad, retrasos, pruebas falsificadas, reversiones y contracargos pueden causar pérdidas. Una atestación o indicador de reputación no garantiza una contraparte ni acredita todos los pagos.
- **Claves y recuperación:** la pérdida o compromiso de credenciales puede impedir la recuperación o permitir acciones no autorizadas. Nunca comparta claves privadas o frases de recuperación con soporte. La recuperación depende de la billetera y modelo de liquidación efectivos.
- **Escrow y arbitraje:** los umbrales de firma y titulares de claves varían por proveedor. Una resolución es distinta de una liquidación confirmada. Disputas, firmas faltantes o participantes no disponibles pueden retrasar o impedir la liquidación. No se garantiza reembolso ni plazo de resolución.
- **Red y software:** la congestión, comisiones, reorganizaciones de blockchain, destinos incorrectos, defectos de software y fallos de infraestructura pueden retrasar o impedir transacciones. Las transferencias pueden ser irreversibles.
- **Activo y liquidez:** la volatilidad, pérdida de paridad de stablecoins, restricciones del emisor y liquidez insuficiente pueden causar pérdidas o impedir la ejecución.
- **Privacidad:** los registros públicos de blockchain y los identificadores seudónimos pueden correlacionarse; los metadatos y pruebas de disputas pueden exponer información personal. No todos los tipos de mensajes están necesariamente cifrados. Consulte la Política de Privacidad para información específica del despliegue.
- **Legislación y servicios externos:** las restricciones, términos de proveedores, requisitos de verificación y leyes varían según la jurisdicción. El código abierto y las denominaciones técnicas de no custodia no establecen una exención regulatoria.

## Riesgos del arbitraje Gen-2 (diseño en revisión)

En el diseño de Gen-2, una persona designada decide la disputa; la ejecución requiere a la parte favorecida y al menos dos de los tres firmantes de ejecución. Los firmantes verifican la decisión y el destino, no el fondo de la disputa. La indisponibilidad de un firmante no impide necesariamente la ejecución si se obtienen todas las demás firmas exigidas, pero la falta de firmas obligatorias puede retrasar o impedir la liquidación. Este mecanismo no corrige una decisión errónea o maliciosa. La independencia de los firmantes aún no ha sido demostrada. Gen-2 no está disponible en producción; el flujo actual de escrow de Bitcoin es independiente.

## Entender la incertidumbre de liquidación



<LegalSettlementFlow />

**Alternativa textual:** Primero, las partes asumen el compromiso de la operación, verifican los fondos y prosiguen con el pago y las pruebas. Si surge una disputa, obtenga la resolución aplicable. Con o sin disputa, se debe obtener la autorización de liquidación exigida antes de comprobar si la liquidación está confirmada. Si está confirmada, el resultado queda confirmado. Si no está confirmada o se desconoce, el resultado permanece pendiente, en recuperación o sin resolver; concilie las pruebas disponibles antes de actuar nuevamente.

Diagrama conceptual ilustrativo, no la máquina de estados normativa ni una promesa de que todos los métodos admitan todas las vías. No deduzca una transferencia confirmada de una resolución registrada o un envío pendiente.

## Sus derechos y asistencia
Si una operación sigue sin resolverse, siga las instrucciones aplicables de disputa y recuperación y conserve las pruebas pertinentes. No repita una transferencia solo porque su estado sea incierto. Utilice el canal de soporte verificado del Operador para reclamaciones. Esta divulgación no elimina derechos legales ni excluye responsabilidades que legalmente no puedan excluirse.

Contacto del Operador y fecha de vigencia: [confirmación pendiente].
