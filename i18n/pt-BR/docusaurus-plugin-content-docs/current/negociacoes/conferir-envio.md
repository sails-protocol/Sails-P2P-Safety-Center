---
title: Confira ativo, rede, endereço e taxas
---
# Confira ativo, rede, endereço e taxas

**Cenário:** você está prestes a enviar criptoativos. Um nome de ativo ou endereço aparentemente correto não basta para confirmar que o destinatário aceita o envio na rede escolhida.

## Antes de depositar em escrow

Conectar uma carteira não comprova que ela consegue assinar as transações exigidas pelo escrow ou recuperar o acesso posteriormente. Confira os requisitos documentados de assinatura e recuperação antes de depositar. Mantenha sua frase de recuperação em segredo e fora do Market; nunca a informe no Market nem ao suporte. Se houver dúvida sobre compatibilidade ou recuperação, não deposite.

A [UX-024 (PR #941)](https://github.com/sails-protocol/Sails-Protocol/pull/941) registra requisitos de aceitação, não comprovação de disponibilidade em produção.

## Checklist antes de confirmar

1. Confira o ativo exato, a rede de envio e a rede aceita no destino, usando as instruções autenticadas da negociação e do serviço recebedor.
2. Compare o endereço completo exibido na confirmação. Não confie apenas nos primeiros e últimos caracteres ou numa instrução alterada por mensagem.
3. Se o destino exigir memo, tag ou outra referência, confira esse campo nas instruções oficiais. Não invente um valor nem suponha que todo destino exige o mesmo campo.
4. Revise valor enviado, taxas e valor esperado no destino. Confira se há saldo suficiente para as taxas exigidas pela carteira.
5. Consulte limites e requisitos de confirmação do serviço. Não adote um número universal de confirmações para todas as redes e operações.

## Depois do envio

Guarde a referência da transação e confira seu estado na rede correspondente. A confirmação na rede e o crédito exibido por um serviço são verificações diferentes. Se o destino não mostrar o valor, procure esclarecimento antes de repetir o envio.

## Se encontrar um erro

Interrompa novos envios e consulte o suporte oficial da carteira ou serviço. Não forneça frase de recuperação a supostos agentes de recuperação. A possibilidade de corrigir um erro depende da rede, do destino e de quem controla as chaves; não existe garantia de recuperação.

**Status:** checklist educativo geral, sem lista de redes suportadas pelo Sails ou garantia de validação automática. Regras de taxas e confirmação devem ser verificadas na carteira e no provedor utilizados.

## Guias relacionados

- [Operação com resultado desconhecido](../operacoes/resultado-desconhecido.md)
- [Limites do escrow](./limites-do-escrow.md)

**Fontes:** [MetaMask: envio para rede ou endereço incorreto](https://support.metamask.io/manage-crypto/move-crypto/send/funds-sent-on-wrong-network) — referência específica dessa carteira; [Bitcoin.org: cuidados e confirmações](https://bitcoin.org/en/you-need-to-know) — referência específica do Bitcoin.

**Revisão editorial:** 2026-10-10.

## Políticas de taxas assinadas

O repositório contém código preparatório de política de taxas assinada e verificação no SDK antes da assinatura ([PR #794](https://github.com/sails-protocol/Sails-Protocol/pull/794)). Não está ativado; as chaves de autoridade e a integração permanecem pendentes. Não presuma que sua carteira faça essas verificações automaticamente. Confira as saídas, taxas e destinatários reais antes de assinar.
