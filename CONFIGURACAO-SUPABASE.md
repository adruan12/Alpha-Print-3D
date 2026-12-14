# Configuração do painel administrativo — Alpha Print 3D

O projeto já contém a interface de administração, autenticação por e-mail/senha, cadastro, edição, exclusão de produtos e upload de imagens. Para ativar a persistência online, conecte-o ao seu projeto Supabase.

## 1. Criar o projeto Supabase

1. Acesse https://supabase.com e crie um projeto.
2. No painel do projeto, abra **Project Settings > API** (ou **API Keys**, conforme a versão do painel).
3. Copie a **Project URL** e a chave pública **Publishable key** (começa com `sb_publishable_`) ou a antiga `anon`. Nunca use `service_role` ou uma chave secreta no frontend.

## 2. Criar as tabelas e regras de segurança

1. No Supabase, abra **SQL Editor > New query**.
2. Copie todo o conteúdo de `supabase-schema.sql`, cole no editor e execute.
3. O script cria a tabela de produtos, a lista de administradores, as regras RLS e o bucket público de imagens. Somente usuários cadastrados na tabela `admin_users` podem alterar produtos ou enviar/remover imagens.

## 3. Criar o único administrador

1. Abra **Authentication > Users > Add user**.
2. Crie o usuário com o e-mail e a senha que serão usados no painel. Desative o cadastro público de usuários em **Authentication > Settings > User Signups** (a opção pode aparecer como “Allow new users to sign up”).
3. Copie o UUID/ID do usuário recém-criado.
4. No **SQL Editor**, execute o comando abaixo substituindo o texto pelo UUID real:

```sql
insert into public.admin_users (user_id)
values ('COLE-AQUI-O-UUID-DO-USUARIO');
```

Não compartilhe a senha do administrador. Se criar outro usuário por engano, não o inclua em `admin_users`.

## 4. Ligar o projeto ao Supabase

1. Na pasta do projeto, faça uma cópia de `.env.example` com o nome `.env`.
2. Preencha os valores reais:

```env
VITE_SUPABASE_URL=https://SEU-PROJETO.supabase.co
VITE_SUPABASE_ANON_KEY=SUA_CHAVE_PUBLICA_ANON_OU_SB_PUBLISHABLE
```

3. Salve e reinicie o servidor local (`Ctrl+C` e `npm run dev`).

## 5. Instalar e testar

```bash
npm install
npm run dev
```

- Catálogo público: `http://localhost:5173/`
- Administração: `http://localhost:5173/admin`

Entre com o e-mail e a senha criados no passo 3. Cadastre um produto de teste, envie uma imagem e confira se ele aparece no catálogo. Teste também editar, ocultar e excluir.

## 6. Publicar

Configure as mesmas duas variáveis de ambiente (`VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`) nas variáveis de ambiente da hospedagem (por exemplo, Vercel ou Netlify) e faça um novo deploy. A hospedagem precisa estar configurada para servir `index.html` nas rotas internas, inclusive `/admin` (SPA fallback).

## Observações

- A chave pública `sb_publishable_` (ou `anon` legada) é própria para uso no navegador, mas a segurança depende das políticas RLS incluídas no SQL. Nunca coloque a chave `service_role` no `.env` do frontend.
- O login não possui cadastro público nem recuperação automática de senha nesta primeira versão. O administrador pode redefinir a senha pelo painel do Supabase.
- Os produtos demonstrativos do arquivo `src/data.js` são exibidos como fallback enquanto o Supabase não está configurado. Depois de configurar, o catálogo passa a consultar os produtos ativos da tabela `products`.
- O bucket `product-images` é público para leitura das fotos do catálogo; somente o administrador autorizado pode enviar, alterar ou excluir arquivos.


## Dados já preenchidos nesta cópia

O arquivo `.env` desta cópia já contém a Project URL e a chave pública Publishable fornecidas pelo proprietário do projeto Alpha Print 3D. Não substitua esses valores, a menos que faça a rotação da chave pública.

**Ainda é necessário executar manualmente no Dashboard do Supabase** o script `supabase-schema.sql`, criar o usuário administrador em Authentication > Users e inserir o UUID dele na tabela `admin_users`, conforme os passos acima. Esta etapa não pode ser concluída apenas com a URL e a chave pública.
