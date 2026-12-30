---
title: Destinatário de pagamento diferente
---

# Destinatário de pagamento diferente

**Cenário:** o banco, provedor de pagamento ou carteira mostra um beneficiário ou destino diferente dos dados do método de pagamento previamente cadastrado ou acordado na negociação.

**Antes de enviar:** não confirme por impulso. Compare as instruções originais, verifique se houve alteração e suspenda a operação se não conseguir esclarecer a divergência por um canal confiável.

**Se já enviou:** guarde o registro da transação, anote o horário e contate prontamente o banco, provedor de pagamento ou serviço de carteira aplicável para verificar os procedimentos disponíveis e siga o processo de suporte/disputa da negociação.

Não confie apenas em capturas de tela, QR codes ou mensagens enviadas fora do fluxo acordado.

**Status:** orientação geral. O escrow de criptoativos não reverte automaticamente pagamentos realizados por métodos externos.

## Verificação criptográfica do destino

O Sails Protocol integrou ao repositório o núcleo de TradeCommitmentV2 e PaymentDestinationDigestV1 ([PR #832](https://github.com/sails-protocol/Sails-Protocol/pull/832), [especificação #816](https://github.com/sails-protocol/Sails-Protocol/pull/816)). O desenho vincula um resumo criptográfico com salt das instruções aos termos assinados. A correspondência verifica a consistência com o destino comprometido, não a titularidade da conta nem o recebimento. O repositório de referência já contém rotas autenticadas de compromisso bilateral e uma função de verificação do destino no SDK. O [contrato da API E25](https://github.com/sails-protocol/Sails-Protocol/blob/bc834bee153c05bca51ceb1f97ba1daa93fe9a12/docs/E25_COMMITMENT_PAIR_API.md) também descreve a entrega cifrada das instruções sem alternativa em texto aberto. Essas evidências não comprovam integração completa de confirmação ou disputa, homologação ou disponibilidade na sua aplicação.

## Se os dados de pagamento não estiverem visíveis

Não interprete a ausência das instruções como autorização para usar um destinatário antigo ou aceitar um substituto enviado pelo chat. Confira o estado atual da negociação e do escrow pelo aplicativo oficial antes de prosseguir. Se não conseguir verificar o destino, interrompa a operação e siga o processo documentado de suporte ou disputa.

No repositório de referência, a [#1011](https://github.com/sails-protocol/Sails-Protocol/pull/1011) restringe quando a contraparte pode ler os dados de pagamento da oferta conforme o estado da negociação e do escrow. Também restringe novos endossos de contas de pagamento às contrapartes elegíveis de negociações concluídas e sem disputa. Um endosso não comprova a titularidade da conta nem o recebimento do pagamento. Trata-se de código integrado, não de comprovação de disponibilidade em produção.
