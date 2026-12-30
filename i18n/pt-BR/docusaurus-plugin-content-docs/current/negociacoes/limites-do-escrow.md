---
title: O que o escrow protege e o que não protege
---

# O que o escrow protege e o que não protege

O escrow pode estabelecer condições para movimentação de criptoativos em uma negociação. **Ele não controla bancos, provedores de pagamento ou carteiras externos usados pelas partes.**

## Não presuma que escrow significa
- Verificação da titularidade ou do controle real de uma conta ou destino de pagamento externo.
- Confirmação automática de liquidação definitiva de um pagamento externo.
- Impossibilidade de fraude, coação, chargeback ou contestação.
- Recuperação garantida de dinheiro enviado a terceiros.

## Antes de negociar
Confirme os termos da negociação e as instruções de pagamento nos canais autorizados. Interrompa a operação diante de divergências e preserve evidências com cuidado à privacidade.

**Status:** explicação conceitual. Qualquer afirmação específica sobre mecanismos do Sails Protocol exige referência a implementação e evidências verificadas.

## Desenho do Gen-2 (não disponível em produção)

Registrar uma decisão de disputa não movimenta fundos por si só. No desenho do Gen-2, a execução exige a parte favorecida e pelo menos dois de três signatários da execução. Este não é o fluxo atual de escrow Bitcoin. Consulte [segurança na arbitragem](../disputas/seguranca-arbitragem.md) para conhecer os limites desse desenho.

## Estado desconhecido do depósito não significa escrow vazio

Se o aplicativo não conseguir verificar um depósito, não envie novamente nem presuma que cancelar ou pagar é seguro. Guarde a referência da transação e verifique a rede e o estado da negociação pelo fluxo documentado antes de tomar outra ação.

A integração entre o Market Gen-2 e o assinador separado no repositório de referência ([#1013](https://github.com/sails-protocol/Sails-Protocol/pull/1013), [#1016](https://github.com/sails-protocol/Sails-Protocol/pull/1016)) tem evidências limitadas de ensaio em Chromium/regtest para liberação, devolução, abertura de disputa e falhas de leitura do depósito. O ensaio oculta as instruções de depósito quando não é possível verificá-lo. A versão de lançamento não permite iniciar esses escrows por política; esses testes não demonstraram uso de fundos reais nem disponibilidade em produção.
