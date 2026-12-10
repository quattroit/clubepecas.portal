import { CookieSettingsButton } from "@/components/cookie-consent/CookieSettingsButton";
import { APP_NAME } from "@/constants/app";
import { CONTACT_EMAIL, LEGAL_EFFECTIVE_DATE } from "@/constants/contact";
import {
  InstitutionalPageShell,
  InstitutionalSection,
  InstitutionalToc,
} from "@/features/institutional/components/InstitutionalPageShell";

const TOC = [
  { id: "dados-coletados", label: "Dados coletados" },
  { id: "finalidade", label: "Finalidade do tratamento" },
  { id: "cookies", label: "Cookies" },
  { id: "regiao", label: "Região de navegação" },
  { id: "compartilhamento", label: "Compartilhamento de dados" },
  { id: "seguranca", label: "Segurança" },
  { id: "direitos", label: "Direitos do usuário" },
  { id: "encarregado", label: "Contato do encarregado" },
  { id: "alteracoes", label: "Alterações da política" },
] as const;

function PrivacidadePageView({ email = CONTACT_EMAIL }: { email?: string }) {
  return (
    <InstitutionalPageShell
      breadcrumbLabel="Privacidade"
      title="Política de Privacidade"
      description={`Esta Política descreve como o ${APP_NAME} coleta, utiliza, armazena e protege dados pessoais no âmbito da plataforma, em alinhamento aos princípios da Lei Geral de Proteção de Dados (LGPD).`}
    >
      <p className="text-small text-muted-foreground -mt-4">
        Vigência: {LEGAL_EFFECTIVE_DATE}
      </p>

      <InstitutionalToc items={[...TOC]} />

      <InstitutionalSection id="dados-coletados" title="1. Dados coletados">
        <p>Podemos coletar as seguintes categorias de dados:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <span className="font-medium">Dados de cadastro:</span> nome,
            sobrenome, e-mail e telefone (quando informado)
          </li>
          <li>
            <span className="font-medium">Dados de perfil de vendedor:</span>{" "}
            nome da loja, cidade, estado, descrição, WhatsApp e URL de foto
          </li>
          <li>
            <span className="font-medium">Dados de anúncios:</span> título,
            descrição, categoria, preço, imagens e informações de
            compatibilidade publicadas pelo usuário
          </li>
          <li>
            <span className="font-medium">Região informada pelo visitante:</span>{" "}
            CEP, cidade e estado, apenas quando você digita o CEP para
            priorizar anúncios e lojas da sua região. Não é necessário ter
            conta
          </li>
          <li>
            <span className="font-medium">Dados de uso e técnicos:</span>{" "}
            registros de acesso, endereço IP, tipo de navegador, páginas
            visitadas e interações necessárias à operação e segurança do serviço
          </li>
          <li>
            <span className="font-medium">Dados de comunicação:</span> mensagens
            enviadas aos canais oficiais de suporte
          </li>
        </ul>
      </InstitutionalSection>

      <InstitutionalSection id="finalidade" title="2. Finalidade do tratamento">
        <p>Os dados são tratados para:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Criar e gerenciar contas de usuários</li>
          <li>Permitir publicação, edição e exibição de anúncios</li>
          <li>
            Exibir perfis públicos de lojas e facilitar o contato comercial
          </li>
          <li>Autenticar acessos e prevenir fraudes e abusos</li>
          <li>Prestação de suporte e atendimento institucional</li>
          <li>
            Cumprir obrigações legais e responder a requisições de autoridades
            competentes
          </li>
          <li>Melhorar a experiência, desempenho e segurança da plataforma</li>
        </ul>
        <p>
          A base legal pode incluir execução de contrato, legítimo interesse
          (quando cabível), cumprimento de obrigação legal e consentimento,
          conforme a hipótese concreta.
        </p>
      </InstitutionalSection>

      <InstitutionalSection id="cookies" title="3. Cookies">
        <p>
          Utilizamos cookies e tecnologias semelhantes essenciais ao
          funcionamento do site (por exemplo, manutenção de sessão, segurança e
          indicação de representantes). Cookies analíticos e de marketing só são
          utilizados com o seu consentimento, coletado por meio do banner de
          cookies exibido na primeira visita. Com consentimento de analytics,
          podemos utilizar o Google Analytics (GA4) para medir visitas,
          navegação, origem dos acessos e estatísticas agregadas de uso.
        </p>
        <p>
          Você pode alterar suas preferências a qualquer momento pelo link{" "}
          <CookieSettingsButton className="text-foreground text-sm font-medium underline-offset-2 hover:underline" />{" "}
          no rodapé do site, ou gerenciar cookies nas configurações do
          navegador. A desativação de cookies essenciais pode comprometer o uso
          de algumas funcionalidades.
        </p>
      </InstitutionalSection>

      <InstitutionalSection id="regiao" title="4. Região de navegação">
        <p>
          Você pode informar um CEP, se quiser, para que o {APP_NAME}{" "}
          identifique a cidade e o estado e priorize anúncios e lojas dessa
          região. Essa informação é voluntária: o site continua utilizável sem
          ela e sem criar uma conta.
        </p>
        <p>
          A preferência fica armazenada neste navegador. O CEP não é gravado
          no banco de dados do {APP_NAME} e não é enviado ao Google Analytics
          nem às preferências de cookies analíticos ou de marketing. A consulta
          do CEP é feita ao serviço ViaCEP para obter a cidade e a UF; em
          seguida, a listagem recebe apenas a cidade e o estado correspondentes
          no catálogo da plataforma. Você pode alterar ou remover a região a
          qualquer momento pelo botão de região no topo do site.
        </p>
      </InstitutionalSection>

      <InstitutionalSection
        id="compartilhamento"
        title="5. Compartilhamento de dados"
      >
        <p>
          Não vendemos dados pessoais. Podemos compartilhar informações nas
          seguintes hipóteses:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <span className="font-medium">Publicação na plataforma:</span> dados
            de anúncios e informações públicas do perfil de loja ficam visíveis
            a visitantes
          </li>
          <li>
            <span className="font-medium">Prestadores de serviço:</span>{" "}
            provedores de infraestrutura, hospedagem, e-mail e monitoramento,
            sempre sob dever de confidencialidade e finalidade limitada
          </li>
          <li>
            <span className="font-medium">Consulta de CEP:</span> quando você
            informa um CEP para definir a região de navegação ou estimar
            entrega, a consulta é enviada ao ViaCEP para identificar o
            endereço. O CEP da região de navegação não é encaminhado ao
            Analytics
          </li>
          <li>
            <span className="font-medium">Ferramentas analíticas:</span> com o
            seu consentimento, dados de uso agregados podem ser processados pelo
            Google Analytics (Google LLC) para estatísticas de visitas e
            navegação. Você pode revogar essa autorização a qualquer momento nas
            preferências de cookies
          </li>
          <li>
            <span className="font-medium">Obrigações legais:</span> quando
            necessário para cumprir lei, ordem judicial ou requisição de
            autoridade
          </li>
          <li>
            <span className="font-medium">Proteção de direitos:</span> para
            investigar fraudes, violações destes Termos ou riscos à segurança
          </li>
        </ul>
      </InstitutionalSection>

      <InstitutionalSection id="seguranca" title="6. Segurança">
        <p>
          Adotamos medidas técnicas e organizacionais razoáveis para proteger
          dados pessoais contra acessos não autorizados, perda, alteração ou
          divulgação indevida. Nenhum sistema é totalmente isento de riscos; os
          usuários também devem proteger suas senhas e dispositivos.
        </p>
      </InstitutionalSection>

      <InstitutionalSection id="direitos" title="7. Direitos do usuário">
        <p>Nos termos da LGPD, o titular pode solicitar, conforme o caso:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Confirmação da existência de tratamento</li>
          <li>Acesso aos dados</li>
          <li>Correção de dados incompletos, inexatos ou desatualizados</li>
          <li>Anonimização, bloqueio ou eliminação de dados desnecessários</li>
          <li>Portabilidade, quando aplicável</li>
          <li>Eliminação de dados tratados com consentimento</li>
          <li>Informação sobre compartilhamentos</li>
          <li>Revogação do consentimento, quando esta for a base legal</li>
        </ul>
        <p>
          Para exercer seus direitos, utilize o canal do encarregado indicado
          abaixo. Poderemos solicitar informações adicionais para confirmar a
          identidade do solicitante.
        </p>
      </InstitutionalSection>

      <InstitutionalSection id="encarregado" title="8. Contato do encarregado">
        <p>
          Para questões relacionadas à privacidade e à proteção de dados
          pessoais no {APP_NAME}, entre em contato com o encarregado (DPO/canal
          de privacidade) pelo e-mail:
        </p>
        <p>
          <a
            href={`mailto:${email}`}
            className="text-primary font-medium underline-offset-4 hover:underline"
          >
            {email}
          </a>
        </p>
        <p className="text-small text-muted-foreground">
          Este endereço é um placeholder institucional e deverá ser confirmado
          ou substituído pelo contato oficial do encarregado antes da publicação
          em produção.
        </p>
      </InstitutionalSection>

      <InstitutionalSection id="alteracoes" title="9. Alterações da política">
        <p>
          Esta Política poderá ser atualizada para refletir mudanças legais,
          operacionais ou tecnológicas. A data de vigência será mantida visível
          nesta página. Recomendamos a consulta periódica deste documento.
        </p>
      </InstitutionalSection>
    </InstitutionalPageShell>
  );
}

export { PrivacidadePageView };
