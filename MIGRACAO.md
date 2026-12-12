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
- Esquema: `supabase/migrations/20261212000000_init_site_athus.sql`.
- Em **Authentication → URL Configuration**, cadastrar como Site URL `https://www.athuspgr.com.br`
  e como Redirect URLs a URL de teste da Vercel e `https://www.athuspgr.com.br/**`.
- Para dar acesso de admin a alguém (depois que a pessoa se cadastrar no site novo):
  `update public.profiles set is_admin = true where id = (select id from auth.users where email = '...');`
- As migrations antigas do PocketBase ficaram em `pocketbase-legado/` só como referência.

### Importar os dados do Skip

O Skip não exporta registros pelo conector. Exporte `contact_requests` e `subscribers` como CSV
pelo painel do Skip Cloud e importe nas tabelas de mesmo nome (o id antigo vai em `legacy_id`).
As senhas dos usuários não podem ser migradas: quem tinha conta precisa usar "Esqueci minha senha"
ou se cadastrar de novo.

## Rodar localmente

```bash
cp .env.example .env.local   # preencha a chave publicável do Supabase
pnpm install
pnpm dev
```

## Hospedagem

`vercel.json` já faz o build (`pnpm build` → `dist`) e o fallback de SPA. O site é 100% estático,
então também funciona em Cloudflare Pages ou Netlify (`public/_redirects`).

## Virada do domínio no registro.br (só com aprovação do George)

Nada abaixo foi executado. A ordem evita qualquer tempo fora do ar:

1. **Antes de tudo, anote o DNS atual.** No registro.br, entre em *Domínios → athuspgr.com.br →
   DNS → Editar zona* e tire um print/cópia de todos os registros. Preste atenção especial nos
   registros **MX, TXT (SPF/DKIM/DMARC) e CNAMEs do Google Workspace**: o e-mail
   `@athuspgr.com.br` depende deles e eles **não podem ser apagados**.
2. **Valide o site novo pela URL da Vercel** (`*.vercel.app`): páginas, formulário de contato,
   newsletter, cadastro, login, painel e "esqueci minha senha".
3. **Reduza o TTL** dos registros `www` e da raiz para 300 s e espere o TTL antigo expirar
   (geralmente algumas horas), para a troca propagar rápido e poder ser desfeita rápido.
4. **Adicione o domínio na Vercel** (*Project → Settings → Domains*): `www.athuspgr.com.br` e
   `athuspgr.com.br` (redirecionando para o `www`). A Vercel mostra os valores exatos; hoje
   costumam ser:
   - `www` → **CNAME** para o valor indicado pela Vercel (ex.: `cname.vercel-dns.com`);
   - raiz `athuspgr.com.br` → **A** para o IP indicado pela Vercel (ex.: `76.76.21.21`).
   Se pedir verificação, adicione o TXT `_vercel` informado.
5. **No registro.br, edite só esses registros** (`www` e raiz), trocando o destino do Skip pelo
   da Vercel. Não mexa em MX/TXT de e-mail. Não troque os servidores DNS (nameservers) do domínio.
6. Aguarde a Vercel marcar o domínio como *Valid Configuration* e emitir o certificado HTTPS.
   Teste `https://www.athuspgr.com.br` e `https://athuspgr.com.br` em aba anônima e no celular (4G).
7. **Mantenha o Skip publicado por pelo menos 1–2 semanas** como plano de volta. Para reverter,
   basta restaurar os valores anotados no passo 1.
8. Só então: remova o domínio do projeto no Skip, desligue a sincronização do GitHub no Skip,
   faça o merge desta branch na `main` e cancele o plano do Skip.
