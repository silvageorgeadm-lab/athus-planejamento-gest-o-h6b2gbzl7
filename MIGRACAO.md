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

## Hospedagem: Cloudflare Pages (escolha do George em 12/12/2026)

Plano gratuito, uso comercial permitido. O site é 100% estático (SPA); sem `404.html` na raiz,
o Pages já devolve o `index.html` para rotas como `/painel`.

1. Painel da Cloudflare → **Workers & Pages** → **Create** → aba **Pages** →
   **Import an existing Git repository** → conectar o GitHub e escolher este repositório.
2. Configuração do build:
   - Production branch: `claude/project-thread-3z0x4a` (trocar para `main` depois do merge)
   - Framework preset: *None* (ou *Vite*, se aparecer)
   - Build command: `pnpm build`
   - Build output directory: `dist`
   - Variáveis de ambiente: `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (valores em
     `.env.example`) e `NODE_VERSION=22`
3. **Save and Deploy**. O site sai em `https://<nome>.pages.dev`.
4. No Supabase (*Authentication → URL Configuration*), pôr a URL `*.pages.dev` como Site URL
   por enquanto e adicionar `https://<nome>.pages.dev/**` e `https://www.athuspgr.com.br/**`
   em Redirect URLs.
5. E-mails de cadastro e de senha: o servidor de e-mail padrão do Supabase só envia para
   membros da organização e tem limite baixo. Antes de abrir o cadastro ao público, configurar
   SMTP próprio em *Authentication → Emails → SMTP Settings* (ex.: Google Workspace com senha de app).

`vercel.json` ficou no repositório caso um dia o site vá para a Vercel Pro.

## Virada do domínio no registro.br (só com aprovação do George)

Nada abaixo foi executado. A ordem evita qualquer tempo fora do ar:

1. **Antes de tudo, anote o DNS atual.** No registro.br, entre em *Domínios → athuspgr.com.br →
   DNS → Editar zona* e tire um print/cópia de todos os registros. Preste atenção especial nos
   registros **MX, TXT (SPF/DKIM/DMARC) e CNAMEs do Google Workspace**: o e-mail
   `@athuspgr.com.br` depende deles e eles **não podem ser apagados**.
2. **Valide o site novo pela URL do Cloudflare Pages** (`*.pages.dev`): páginas, formulário de contato,
   newsletter, cadastro, login, painel e "esqueci minha senha".
3. **Reduza o TTL** dos registros `www` e da raiz para 300 s e espere o TTL antigo expirar
   (geralmente algumas horas), para a troca propagar rápido e poder ser desfeita rápido.
4. **Adicione o domínio no Cloudflare Pages** (*projeto → Custom domains → Set up a domain*):
   `www.athuspgr.com.br`. Como o DNS fica no registro.br (e não na Cloudflare), o Pages pede um
   **CNAME** `www` → `<nome>.pages.dev`. Ele só aceita CNAME, então o domínio sem `www`
   (`athuspgr.com.br`) não pode apontar direto para o Pages; para ele, use o redirecionamento
   do próprio registro.br (se disponível) para `https://www.athuspgr.com.br`, ou, numa etapa
   futura, mova o DNS para a Cloudflare (gratuito), recriando antes todos os registros de e-mail.
5. **No registro.br, edite só o registro `www`**, trocando o destino do Skip pelo `<nome>.pages.dev`.
   Não mexa em MX/TXT de e-mail. Não troque os servidores DNS (nameservers) do domínio.
6. Aguarde o Pages marcar o domínio como *Active* e emitir o certificado HTTPS.
   Teste `https://www.athuspgr.com.br` e `https://athuspgr.com.br` em aba anônima e no celular (4G).
7. **Mantenha o Skip publicado por pelo menos 1–2 semanas** como plano de volta. Para reverter,
   basta restaurar os valores anotados no passo 1.
8. Só então: remova o domínio do projeto no Skip, desligue a sincronização do GitHub no Skip,
   faça o merge desta branch na `main` e cancele o plano do Skip.
