export function PrivacyContent() {
  return (
    <>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">1. Quem somos</h2>
        <p>
          Athus Planejamento e Gestão de Resultados Ltda., inscrita no CNPJ sob nº
          12.218.130/0001-84, com sede na Av. Portugal, 1148, Quadra L29, Setor Marista, CEP
          74150-030, Goiânia/GO, é a <strong>controladora</strong> dos dados pessoais coletados
          neste site. E-mail do Encarregado (DPO): privacidade@athuspgr.com.br.
        </p>
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">2. Quais dados coletamos</h2>
        <p>
          <strong>Formulário de contato:</strong> nome, e-mail, telefone, tipo de instituição e
          mensagem.
        </p>
        <p>
          <strong>Área logada:</strong> nome, e-mail, empresa e senha (armazenada como hash).
        </p>
        <p>
          <strong>WhatsApp:</strong> número de telefone, nome e conteúdo da conversa.
        </p>
        <p>
          <strong>Navegação:</strong> endereço IP, dispositivo, navegador, páginas visitadas, fonte
          de tráfego e cookies.
        </p>
        <p>
          <strong>Logs de aplicação:</strong> mantidos por 6 meses, conforme o Marco Civil da
          Internet (Lei 12.965/2014).
        </p>
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">2.1. Dados pessoais sensíveis</h2>
        <p>
          A Athus pode processar dados de saúde apenas no âmbito de contratos com clientes
          institucionais, atuando como <strong>operadora</strong> (art. 5º, VII, LGPD), sob as
          instruções do controlador.{' '}
          <strong>Esse tratamento não ocorre por meio deste site.</strong>
        </p>
        <p>
          Base legal: art. 11, II (tutela da saúde) e art. 11, I (consentimento específico, quando
          necessário).
        </p>
        <p>
          <strong>Distinção de papéis:</strong> como <em>controladora</em>, tratamos dados de
          visitantes/leads/usuários; como <em>operadora</em>, tratamos dados de saúde de clientes
          institucionais.
        </p>
        <p>
          Comprometemo-nos com o sigilo profissional e, quando aplicável, com as normas do CFM/ANS.
          Caso a área logada passe a acessar informações de saúde, implementaremos autenticação em
          dois fatores (2FA), trilha de auditoria, princípio do menor privilégio e criptografia em
          repouso.
        </p>
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">
          3. Para que usamos e com qual base legal
        </h2>
        <table className="w-full text-sm border border-border">
          <thead>
            <tr className="bg-muted">
              <th className="p-2 text-left">Finalidade</th>
              <th className="p-2 text-left">Dados</th>
              <th className="p-2 text-left">Base legal</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-border">
              <td className="p-2">Resposta a contato</td>
              <td className="p-2">Nome, e-mail, telefone, mensagem</td>
              <td className="p-2">Art. 7º, I (consentimento)</td>
            </tr>
            <tr className="border-t border-border">
              <td className="p-2">Cadastro e acesso à área logada</td>
              <td className="p-2">Nome, e-mail, senha, empresa</td>
              <td className="p-2">Art. 7º, V (execução de contrato)</td>
            </tr>
            <tr className="border-t border-border">
              <td className="p-2">Comunicação por WhatsApp</td>
              <td className="p-2">Número, nome, conversa</td>
              <td className="p-2">Art. 7º, I (consentimento)</td>
            </tr>
            <tr className="border-t border-border">
              <td className="p-2">Análise de navegação</td>
              <td className="p-2">IP, dispositivo, páginas visitadas</td>
              <td className="p-2">Art. 7º, IX (legítimo interesse)</td>
            </tr>
            <tr className="border-t border-border">
              <td className="p-2">Marketing</td>
              <td className="p-2">E-mail</td>
              <td className="p-2">Art. 7º, I (consentimento)</td>
            </tr>
            <tr className="border-t border-border">
              <td className="p-2">Segurança e logs</td>
              <td className="p-2">IP, logs de acesso</td>
              <td className="p-2">Art. 7º, II (cumprimento legal)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">4. Compartilhamento</h2>
        <p>
          Podemos compartilhar dados com: provedor de hospedagem; serviço de e-mail marketing; CRM;
          Google LLC (Analytics, Ads — com IP anonimizado); Meta Platforms, Inc. (Pixel — somente
          após consentimento); WhatsApp / Meta Platforms, Inc.
        </p>
        <p>
          Transferências internacionais podem ocorrer (art. 33, LGPD), com salvaguardas adequadas
          (cláusulas contratuais padrão).{' '}
          <span className="text-yellow-600 font-semibold">
            PENDENTE – confirmar fornecedores específicos com a Athus.
          </span>
        </p>
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">5. Prazos de retenção</h2>
        <table className="w-full text-sm border border-border">
          <thead>
            <tr className="bg-muted">
              <th className="p-2 text-left">Categoria</th>
              <th className="p-2 text-left">Prazo</th>
              <th className="p-2 text-left">Critério</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-border">
              <td className="p-2">Leads não convertidos</td>
              <td className="p-2">24 meses</td>
              <td className="p-2">Interesse legítimo</td>
            </tr>
            <tr className="border-t border-border">
              <td className="p-2">Dados contratuais</td>
              <td className="p-2">5 anos após o fim do contrato</td>
              <td className="p-2">Obrigação legal</td>
            </tr>
            <tr className="border-t border-border">
              <td className="p-2">Logs de navegação</td>
              <td className="p-2">6 meses</td>
              <td className="p-2">Marco Civil da Internet</td>
            </tr>
            <tr className="border-t border-border">
              <td className="p-2">Dados de marketing</td>
              <td className="p-2">Até retirada do consentimento</td>
              <td className="p-2">Consentimento</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">6. Direitos do titular</h2>
        <p>
          Conforme o art. 18 da LGPD, você tem direito a: confirmação de tratamento; acesso aos
          dados; correção; anonimização; portabilidade; eliminação; informação sobre
          compartilhamento; revogação do consentimento. Os pedidos são gratuitos e respondidos em
          até 15 dias. Você também pode recorrer à ANPD.
        </p>
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">7. Como exercer seus direitos</h2>
        <p>
          Canal: <strong>privacidade@athuspgr.com.br</strong> (Encarregado de Proteção de Dados).
          Você também pode registrar reclamação na ANPD.
        </p>
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">8. Segurança</h2>
        <p>
          Adotamos HTTPS para dados em trânsito, controles de acesso, backups e compromisso de
          comunicação de incidentes conforme a LGPD.
        </p>
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">9. Menores de idade</h2>
        <p>
          Este site não é direcionado a menores de 18 anos. Não coletamos intencionalmente dados de
          menores.
        </p>
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">10. Alterações desta política</h2>
        <p>
          Esta política pode ser atualizada. Notificaremos mudanças significativas pelo site.
          Histórico de versões:
        </p>
        <table className="w-full text-sm border border-border">
          <thead>
            <tr className="bg-muted">
              <th className="p-2 text-left">Versão</th>
              <th className="p-2 text-left">Data</th>
              <th className="p-2 text-left">Resumo</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-border">
              <td className="p-2">1.0.0</td>
              <td className="p-2">15/07/2025</td>
              <td className="p-2">Versão inicial</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  )
}
