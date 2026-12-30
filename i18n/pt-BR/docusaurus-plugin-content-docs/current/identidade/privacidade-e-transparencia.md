---
title: "Privacidade e transparência de dados"
---

# Privacidade e transparência de dados

Este guia explica a implementação de referência inspecionada em 05/12/2026. É educacional, não uma política vigente nem prova da configuração em produção.

## Por onde passam seus dados

1. **Seu dispositivo:** confira onde e como sua carteira armazena e utiliza suas chaves. Proteja suas credenciais de acesso e backups verificados, mantenha o dispositivo seguro e lembre-se de que um aparelho desbloqueado ou comprometido pode expor segredos. Não presuma que o armazenamento, a proteção e a recuperação de chaves funcionam da mesma forma em carteiras e modelos de escrow diferentes.
2. **O nó:** identidade pública, reputação, ofertas, negociações, instruções de pagamento, mensagens, provas e registros operacionais podem ser necessários à coordenação. Identidade por chave pública é pseudônima, não anônima.
3. **Outras partes e serviços externos:** contrapartes, responsáveis autorizados por disputas, serviços de rede e armazenamento de provas podem receber informações pertinentes. Registros públicos da blockchain podem ser copiados e correlacionados. Nós independentes têm suas próprias práticas.

<PrivacyDataFlow />

## Mensagens e pagamentos

No cliente inspecionado, a cifra de mensagens é opcional e desativada por padrão. Se estiver indisponível ou desligada, é enviado texto legível; operadores autorizados com acesso aos dados armazenados podem lê-lo. Ativar a cifra não protege mensagens anteriores. Evite detalhes sensíveis no chat. Uma chave PIX nas instruções pode revelar CPF, telefone ou e-mail; o hash de uma conta de pagamento não torna anônimos outros campos.

## Conexões externas e IA

O navegador inspecionado importa Google Fonts, podendo revelar IP e dados técnicos. Imagens externas, serviços blockchain e armazenamento opcional dependem da configuração. Um nó pode habilitar IA local para analisar conteúdo legível; processamento local continua sendo tratamento de dados pessoais. Não presuma que recursos opcionais estejam ativos ou que uma sugestão automatizada seja decisão final.

## Retenção e direitos

Registros servem a finalidades distintas: participação, conciliação, disputas, segurança e recuperação. O código inspecionado não estabelece exclusão automática de conta nem expurgo geral. Eventos encadeados por hash podem preservar cópias; dados públicos da blockchain não estão sob controle unilateral de exclusão do nó. Prazos reais, bases legais e contato testado para direitos ainda precisam de confirmação. Não envie provas sensíveis a contatos não verificados.

## Proteja-se

Compartilhe somente informações necessárias com a contraparte correta. Confira a cifra antes de enviar, minimize provas e oculte dados irrelevantes de terceiros sem alterar a evidência pertinente. Faça backups seguros e nunca compartilhe chaves privadas ou frases de recuperação. Consulte a [minuta da Política de Privacidade](../../privacy-policy), ainda não vigente.

Base: [cliente e protocolo de referência, db234582](https://github.com/sails-protocol/Sails-Protocol/tree/db234582434039c4e568d114ad9735879378680b). Leitura de código; implantação e revisão jurídica pendentes.
