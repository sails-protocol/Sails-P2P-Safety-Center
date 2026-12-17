---
title: Liquidez falsa e ofertas boas demais
---
# Liquidez falsa e ofertas boas demais

**Cenário:** Uma oferta P2P apresenta preço ou volume muito atraente, mas não possui histórico verificável compatível.

## Sinais de alerta
- Preço muito fora das ofertas comparáveis.
- Grande volume anunciado sem histórico confiável.
- Pedido de adiantamento ou liquidação fora do escrow.

## Como agir
1. Compare preços, limites, taxas e métodos de pagamento.
2. Consulte o histórico sem tratá-lo como garantia.
3. Verifique o funcionamento real da liquidação na aplicação.
4. Não transfira fundos fora do fluxo acordado por urgência.

## Limites
Uma oferta não comprova disponibilidade real. Detecção automática de liquidez falsa não deve ser presumida implementada.

**Status:** orientação educativa geral; não representa funcionalidade automática implementada ou garantia de recuperação.

**Fonte:** [Catálogo de ameaças do Sails Protocol](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/THREAT_MODEL.md).

A implementação de referência verifica se a declaração assinada de capacidade corresponde à revisão aceita da oferta e reserva capacidade quando o compromisso bilateral é concluído. Capacidade declarada não comprova saldo na carteira, depósito bem-sucedido ou liquidação. A disponibilidade em produção não está comprovada. [Contrato da API E25](https://github.com/sails-protocol/Sails-Protocol/blob/bc834bee153c05bca51ceb1f97ba1daa93fe9a12/docs/E25_COMMITMENT_PAIR_API.md).
