# TI Legends no GitHub Pages (tela cheia no iPhone)

Esta pasta é a versão do TI Legends para ter um endereço próprio. Instalada no iPhone pela tela de início, ela abre **sem nenhuma barra do Safari**. A versão principal continua sendo a do itch.io.

## O que tem aqui
- `index.html`: o jogo protegido por senha (o mesmo do itch.io, mas criptografado)
- `manifest.json` e `icon-*.png`: nome e ícone do app na tela de início
- `sw.js`: guarda o jogo no aparelho para funcionar offline depois da primeira abertura
- `.nojekyll`: avisa o GitHub para publicar os arquivos como estão (pode ficar oculto no seu computador, tudo bem)
- `capa.png`: a capa, caso queira usar no repositório

## Senha de acesso
O jogo desta versão fica **criptografado**: sem a senha certa, ninguém consegue abrir nem ler o código, mesmo vendo os arquivos no GitHub.

**Ativar (uma vez só):** abra o Supabase → **SQL Editor** → cole todo o conteúdo do arquivo `supabase-senha.sql` (que veio separado) → **Run**. A senha inicial é `Senha@2026`.

**Trocar a senha:** Supabase → **Table Editor** → tabela `acesso` → clique duas vezes na coluna `senha`, digite a nova e salve. Vale na hora: quem já estava logado precisa digitar a nova na próxima vez que abrir com internet.

⚠️ Nunca mexa na coluna `chave` e **não envie o `supabase-senha.sql` para o GitHub**.

O aparelho lembra a senha, então não precisa digitar toda vez. Sem internet, quem já entrou antes continua jogando.

## Publicar (uns 5 minutos, grátis)
1. Crie uma conta em github.com (grátis).
2. Clique em **+ → New repository**. Nome: `ti-legends`. Deixe **Public** e clique em **Create repository**.
3. Na página do repositório, clique em **uploading an existing file** e arraste **todos os arquivos desta pasta** (não a pasta, os arquivos de dentro). Clique em **Commit changes**.
4. Vá em **Settings → Pages**. Em *Branch*, escolha **main** e a pasta **/ (root)** e clique em **Save**.
5. Espere 1 a 2 minutos. O endereço aparece no topo da página Pages, assim:
   `https://SEU-USUARIO.github.io/ti-legends/`

## Instalar no iPhone
1. Abra o endereço no **Safari** (precisa ser o Safari).
2. Toque em **Compartilhar** (quadrado com seta para cima) → **Adicionar à Tela de Início** → **Adicionar**.
3. Abra pelo ícone **TI Legends** que apareceu. Pronto: tela cheia, sem barras. Com o celular deitado, até a hora e a bateria somem.

No Android, o Chrome oferece **Instalar app** no menu ⋮, e o botão ⛶ do jogo também funciona direto.

## Atualizar o jogo depois
1. No repositório, clique em `index.html` → ícone de lápis não serve (arquivo grande); use **Add file → Upload files** e envie o `index.html` novo por cima (peça a versão com senha; a chave do Supabase continua a mesma). **Commit changes**.
2. Abra o `sw.js`, troque `ti-legends-v1` por `ti-legends-v2` (v3, v4... a cada atualização) e salve. Isso faz os celulares baixarem a versão nova.
3. Quem já instalou recebe a atualização ao abrir o app com internet (às vezes precisa fechar e abrir de novo).

## Dica
Na página do jogo no itch.io, vale colocar um aviso:
> **Jogando no iPhone?** Para tela cheia, abra https://SEU-USUARIO.github.io/ti-legends/ no Safari e toque em Compartilhar → Adicionar à Tela de Início.
