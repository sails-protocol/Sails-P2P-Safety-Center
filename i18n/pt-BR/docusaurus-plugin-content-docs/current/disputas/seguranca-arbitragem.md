---
id: seguranca-arbitragem
slug: /seguranca-arbitragem
title: "Segurança na arbitragem: limites e responsabilidades"
sidebar_position: 10
---

# Segurança na arbitragem: limites e responsabilidades

Um árbitro pode ajudar a avaliar uma disputa, mas não comprova automaticamente a liquidação bancária, não reverte transferências e não garante recuperação de valores.

## Antes de aceitar uma arbitragem
- Confirme o canal e a identidade na interface oficial, nunca apenas por mensagem privada.
- Entenda quais evidências podem ser acessadas e quais poderes de decisão realmente existem.
- Não prometa resultados nem solicite pagamentos para contas sem relação com a negociação.

## Durante uma disputa
- Preserve registros originais e horários; oculte dados pessoais irrelevantes.
- Diferencie fatos verificáveis de capturas de tela, alegações e interpretações.
- Declare conflitos de interesse e evite acordos privados com as partes.

## Uma decisão não é uma liquidação concluída
- Confira separadamente a decisão registrada e o estado da liquidação na interface oficial.
- Uma decisão arbitral, por si só, não comprova a coleta das assinaturas exigidas nem a conclusão de uma transferência.
- Se a execução permanecer incerta, utilize o processo documentado de suporte ou conciliação. Não presuma falha nem autorize pagamento duplicado apenas pela ausência de confirmação.

## Desenho do Gen-2 — decisão e execução

No desenho do Gen-2, uma pessoa designada decide a disputa. Registrar a decisão, por si só, não movimenta os fundos. Para executá-la, a parte favorecida e pelo menos dois dos três signatários da execução precisam assinar. Esses signatários verificam a decisão e o destino dos fundos, mas não votam sobre quem tem razão.

O fluxo pode seguir se um signatário estiver indisponível, desde que todas as demais assinaturas exigidas sejam obtidas. Isso não corrige uma decisão errada ou maliciosa. A independência dos signatários ainda não foi comprovada. O Gen-2 não está disponível em produção.

Este desenho é separado do fluxo atual de escrow Bitcoin.

## Separação de papéis e evidências atuais

A implementação de referência agora verifica identidades de participantes distintas entre comprador, vendedor, titular da chave de decisão e operadores do escrow nas etapas aplicáveis anteriores ao depósito ([#1015](https://github.com/sails-protocol/Sails-Protocol/pull/1015)). Identidades cadastradas diferentes não comprovam que pessoas ou organizações distintas as controlam. O ensaio Gen-2 documentado na [#1016](https://github.com/sails-protocol/Sails-Protocol/pull/1016) inclui a abertura de disputas e decisões acionadas pelos testes; decidir a disputa pela própria tela do árbitro não foi demonstrado. São resultados limitados ao repositório e ao regtest, não um serviço de arbitragem em produção.

## Se um árbitro agir de má-fé
Registre o ocorrido pelo canal formal disponível. Não presuma que eleição, caução, perda de colateral ou desbloqueio estejam implementados sem política aprovada e evidência técnica do protocolo em produção.

## Limites e privacidade
Este é um guia educativo, não uma especificação operacional de arbitragem do Sails Protocol. O escrow de criptoativos não comprova a liquidação de pagamentos fiduciários.

**Classificação:** Orientação geral. Não afirma que mecanismos de seleção, colateral ou penalidade de árbitros já existam.
