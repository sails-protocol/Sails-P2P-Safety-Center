---
title: Manipulação de reputação e golpes de saída
---
# Manipulação de reputação e golpes de saída

**Cenário:** Um participante constrói histórico com pequenas operações e depois propõe uma negociação muito maior ou fora das condições habituais.

## Sinais de alerta
- Muitas operações pequenas seguidas de aumento brusco do valor.
- Histórico concentrado em poucas contrapartes.
- Pressão para contornar limites ou mudar instruções.

## Como agir
1. Avalie o risco da operação atual, não apenas a pontuação.
2. Respeite os limites e o fluxo de liquidação aplicáveis.
3. Verifique condições extraordinárias e mudanças de pagamento.
4. Interrompa quando o risco atual não corresponder ao histórico.

## Limites
Reputação não garante identidade nem honestidade futura. Análise de grafos Sybil, decaimento temporal e diversidade de contrapartes constam como planejados no repositório.

Um Vouch é um endosso de um participante, não uma garantia de identidade ou pagamento. O código de referência reduz a reputação de quem concedeu o Vouch quando ele é queimado. Isso não comprova que o mecanismo esteja habilitado no seu aplicativo. [Fonte](https://github.com/sails-protocol/Sails-Protocol/blob/bc834bee153c05bca51ceb1f97ba1daa93fe9a12/src/modules/open-reputation/vouch.service.ts).

**Status:** orientação educativa geral; não representa funcionalidade automática implementada ou garantia de recuperação.

**Fonte:** [Catálogo de ameaças do Sails Protocol](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/THREAT_MODEL.md).

## Continue a leitura

- [Pressão por avaliação negativa](./pressao-por-avaliacao.md)
