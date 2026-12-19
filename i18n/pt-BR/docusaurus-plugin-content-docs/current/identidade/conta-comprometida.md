---
title: Suspeita de conta comprometida
---

# Suspeita de conta comprometida

**Cenário:** você observa alterações de dados, métodos de pagamento ou mensagens que não reconhece.

## Medidas iniciais
1. Interrompa operações suspeitas, se isso puder ser feito com segurança.
2. Acesse o serviço por endereço ou aplicativo conhecido, não por links recebidos em mensagens.
3. Revogue sessões e credenciais comprometidas pelos controles realmente disponíveis na aplicação.
4. Proteja sua carteira e contas financeiras seguindo os procedimentos oficiais de cada provedor.
5. Preserve evidências relevantes sem publicar dados pessoais ou segredos de autenticação.

**Atenção:** apagar um método de pagamento da interface não significa necessariamente revogar permissões já concedidas ou alterar termos de negociações em andamento. Confirme as garantias efetivas do serviço utilizado.

**Status:** orientação geral; nenhuma capacidade de revogação cross-app é afirmada como implementada.

## Revogar permissões não é reverter uma transação

Segundo a política de capacidades aprovada, uma permissão revogada ou expirada não pode autorizar um novo compromisso de execução. Outra permissão independentemente válida ainda pode autorizar a operação inalterada. A revogação após o registro durável da autorização de execução não cancela automaticamente a operação nem reverte uma transferência. Confira o estado real da operação antes de tentar outro pagamento. A implementação de referência possui uma verificação de execução condicionada à configuração; isso não comprova disponibilidade em produção nem revogação universal de sessões. [ADR-004](https://github.com/sails-protocol/Sails-Protocol/blob/bc834bee153c05bca51ceb1f97ba1daa93fe9a12/docs/adr/ADR-004-capability-grant-temporal-authority.md).

## Sair da conta não comprova a revogação da sessão

Fechar o aplicativo, limpar os dados locais ou sair da conta em um dispositivo não comprova, por si só, que o servidor invalidou a sessão comprometida ou encerrou conexões que já estavam abertas. Use os controles documentados de revogação de sessão, quando disponíveis, confirme o resultado e procure o serviço por um canal oficial se não conseguir verificar a revogação. Em um dispositivo confiável, confira sessões ativas e negociações em andamento, quando houver esses controles. Não compartilhe tokens de sessão, senhas ou frases de recuperação da carteira com ninguém.

**Limite da implementação de referência do Sails:** a [PR #838](https://github.com/sails-protocol/Sails-Protocol/pull/838), integrada ao repositório, trata da admissão de novas conexões WebSocket; ela não encerra uma conexão já aberta quando a sessão subjacente termina. A revogação no servidor e os controles ainda pendentes são acompanhados na [issue #312](https://github.com/sails-protocol/Sails-Protocol/issues/312). Isso não comprova disponibilidade em produção nem revogação de todas as sessões da conta.
