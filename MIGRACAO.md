# Migração do site Athus: Skip → GitHub + Supabase

Este repositório era sincronizado automaticamente pelo Skip (goskip). A branch desta migração
troca o backend PocketBase (Skip Cloud) pelo Supabase e remove a dependência do script do Skip.

> **Cuidado com a sincronização do Skip.** Enquanto o projeto no Skip estiver ligado a este
> repositório, **não faça merge desta branch na `main`**: o Skip puxa a `main` e uma próxima
> publicação por lá quebraria o site atual (ele espera o PocketBase). Faça o deploy de teste a
> partir desta branch. Só depois da virada de DNS validada é que se desliga a sincronização no
> Skip e se faz o merge.

## O que havia no Skip (levantado em 12/12/2026)

| Item | Situação no Skip | Destino |
|---|---|---|
| Código (Vite + React + shadcn) | Igual ao deste repositório (commit `8ca2b1a`) | Este repo |
| Coleção `users` (auth) com `name`, `company`, `avatar` | 1 conta semeada (admin) + cadastros do site | Supabase Auth + tabela `profiles` + bucket `avatars` |
| Coleção `contact_requests` (formulário de contato) | Leads do site | Tabela `contact_requests` |
| Coleção `subscribers` (newsletter) | E-mails inscritos | Tabela `subscribers` |
| Variáveis de ambiente do projeto | Nenhuma além de `VITE_POCKETBASE_URL` (gerida pelo Skip) | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` |
| Secrets do backend | Só secrets de sistema do Skip (IA, conectores, token) | Nada a migrar |
| OAuth (Google, Microsoft etc.) | Todos desligados | Nada a migrar |
| SMTP | Relay padrão do Skip (`noreply@mail.goskip.dev`, 50/h) | Configurar SMTP próprio no Supabase (recomendado) |
| Hooks / agentes de IA | Nenhum | Nada a migrar |
| Rotas | `/`, `/servicos/:slug`, `/solucoes/:pillarId`, políticas, `/cadastro`, `/login`, `/painel` | Iguais, mais `/redefinir-senha` |

Melhoria de segurança: no Skip, **qualquer usuário cadastrado conseguia listar todos os leads e
inscritos**. No Supabase, só perfis com `is_admin = true` leem essas tabelas.

## Supabase

- Projeto: `site-athus` (região São Paulo, `sa-east-1`), org Athus.org, plano Free.
- Esquema: `supabase/migrations/` (já aplicado no projeto em 12/12/2026).
- Em **Authentication → URL Configuration**, cadastrar como Site URL `https://www.athuspgr.com.br`
  e como Redirect URLs a URL de teste do Cloudflare Pages (`*.pages.dev`) e `https://www.athuspgr.com.br/**`.
- Para dar acesso de admin a alguém (depois que a pessoa se cadastrar no site novo):
  `update public.profiles set is_admin = true where id = (select id from auth.users where email = '...');`
- As migrations antigas do PocketBase ficaram em `pocketbase-legado/` só como referência.

### Dados do Skip

Os registros do Skip eram dados de teste e, por decisão do George (12/12/2026), não foram
importados. As senhas também não migram: quem quiser conta no site novo se cadastra de novo.

## Rodar localmente

```bash
cp .env.example .env.local   # preencha a chave publicável do Supabase
pnpm install
pnpm dev
```

## Hospedagem: Cloudflare Workers (plano gratuito)

O George escolheu a Cloudflare em 12/12/2026. O painel novo da Cloudflare não cria mais projetos
Pages ligados ao Git, então o site roda como **Worker com Static Assets** (`wrangler.jsonc`):
só arquivos estáticos, sem código no servidor, e as rotas da SPA devolvem o `index.html`.
Requisições a arquivos estáticos são gratuitas e ilimitadas no plano free.

1. Painel → **Workers & Pages** → **Create application** → **From Git repository** →
   **Continue with GitHub** → escolher este repositório.
2. Configuração:
   - Project name: `site-athus`
   - Build command: `pnpm build`
   - Deploy command: `npx wrangler deploy`
   - Em *Advanced settings*: branch de produção `claude/project-thread-3z0x4a` (trocar para
     `main` depois do merge) e **Build variables** `VITE_SUPABASE_URL`,
     `VITE_SUPABASE_PUBLISHABLE_KEY` (valores em `.env.example`) e `NODE_VERSION=22`.
     Têm que ser variáveis **de build**, porque o Vite as embute no JavaScript na hora do build.
3. **Deploy**. Depois, em *Settings → Build*, conferir a branch de produção, as variáveis e o
   **API token** (se aparecer "Configured API token unavailable", criar um novo). O site sai em `https://site-athus.silvageorgeadm.workers.dev`.
4. No Supabase (*Authentication → URL Configuration*), pôr essa URL como Site URL por enquanto e
   adicionar `https://site-athus.silvageorgeadm.workers.dev/**` e `https://www.athuspgr.com.br/**`
   em Redirect URLs.
5. E-mails de cadastro e de senha: o servidor de e-mail padrão do Supabase só envia para
   membros da organização e tem limite baixo. Antes de abrir o cadastro ao público, configurar
   SMTP próprio em *Authentication → Emails → SMTP Settings* (ex.: Google Workspace com senha de app).

`vercel.json` ficou no repositório caso um dia o site vá para a Vercel Pro.

## Virada do domínio no registro.br (só com aprovação do George)

Nada abaixo foi executado. Um Worker só atende domínio próprio quando o DNS do domínio está na
Cloudflare. Por isso a virada é: **o domínio continua registrado no registro.br, mas a gestão do
DNS passa para a Cloudflare (grátis)**. A ordem evita tempo fora do ar e perda de e-mail:

1. **Anote o DNS atual.** No registro.br, *Domínios → athuspgr.com.br → DNS → Editar zona*:
   tire print/cópia de todos os registros. Os mais importantes são **MX, TXT (SPF/DKIM/DMARC)
   e CNAMEs do Google Workspace**, porque o e-mail `@athuspgr.com.br` depende deles.
2. **Valide o site novo pela URL `*.workers.dev`**: páginas, formulário de contato,
   newsletter, cadastro, login, painel e "esqueci minha senha".
3. **Adicione o domínio na Cloudflare** (*Account home → Add a domain → athuspgr.com.br*,
   plano Free). Ela importa os registros atuais. **Confira um a um com a lista do passo 1**
   e crie o que faltar (principalmente MX e TXT). Mantenha `www` e a raiz apontando para o
   Skip, como hoje, nesta etapa.
4. **Troque os servidores DNS no registro.br** pelos dois nameservers que a Cloudflare indicar.
   Como os registros são os mesmos, o site continua no Skip e o e-mail continua funcionando.
   Aguarde a Cloudflare mostrar o domínio como *Active* (minutos a algumas horas) e teste o
   envio e o recebimento de e-mail.
5. **Aponte o domínio para o Worker**: *Workers & Pages → site-athus → Settings → Domains &
   Routes → Add → Custom domain* com `www.athuspgr.com.br` e `athuspgr.com.br`. A Cloudflare
   troca os registros desses dois nomes sozinha e emite o HTTPS. Se ela recusar porque já
   existe registro com esse nome, apague antes só o registro `www`/raiz que aponta para o Skip.
6. Teste `https://www.athuspgr.com.br` e `https://athuspgr.com.br` em aba anônima e no celular.
7. **Plano de volta:** remover o custom domain do Worker e recriar os registros do Skip anotados
   no passo 1 (ou, no limite, voltar os nameservers do registro.br para os originais).
   Mantenha o Skip publicado por pelo menos 1–2 semanas.
8. Só então: remova o domínio do projeto no Skip, desligue a sincronização do GitHub no Skip,
   faça o merge desta branch na `main`, troque a branch de produção do Worker para `main` e
   cancele o plano do Skip.
