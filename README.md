# DAVI FILMS · Site de portfólio

Site em React (Vite) com abertura em vídeo, galeria de trabalhos, player em tela expandida,
tabela de serviços com calculadora de orçamento enviada pelo Direct do Instagram, "Sobre mim" e contatos.

---

## 1. O que você vai editar (sem mexer no resto)

Tudo o que muda no dia a dia fica em **3 arquivos** dentro de `src/config/`:

| Arquivo | O que tem |
|---|---|
| `site.js` | Instagram (@ que recebe os Directs), textos do "Sobre mim", vídeo da abertura |
| `projects.js` | Lista de trabalhos da galeria e categorias |
| `services.js` | Serviços, descrições e **preços** |

### Contato e orçamentos: só pelo Direct
Todo contato vai para o Direct do Instagram do usuário em `instagram:` (`src/config/site.js`).
O Instagram não deixa um link já abrir a conversa com texto escrito, então a calculadora
**copia o orçamento** e **abre o Direct** de @davipazzi: o cliente só cola e envia.
Se a cópia falhar em algum navegador, o cliente vê a mensagem em "Ver mensagem" e copia à mão.

### Adicionar um trabalho
1. Coloque o vídeo em `public/media/` (MP4, de preferência até 25 MB).
2. Copie um bloco `{ ... }` em `src/config/projects.js`, cole no topo da lista e troque os campos.
3. A ordem da lista é a ordem da galeria.

O campo `video` aceita:
- um arquivo seu: `'media/meu-video.mp4'`
- um link direto de vídeo `.mp4` hospedado em outro lugar (Cloudinary, Bunny, Cloudflare R2…)
- um link do YouTube ou Vimeo

Se o trabalho só existe no Instagram, deixe `video: ''` e preencha `instagram:` com o link do post/reel:
o player mostra o post incorporado. O Instagram não deixa baixar a capa automaticamente,
então nesse caso coloque uma imagem em `cover`.

Sem `cover`, o site usa um quadro do próprio vídeo como capa. Sem `format`, a proporção é detectada sozinha.

**Atalho (opcional):** com o FFmpeg instalado, este comando gera a versão leve, a capa e a prévia:
```
npm run video -- caminho/do/video.mov nome-do-trabalho 8
```
(`8` é o segundo do vídeo usado como capa.)

### Excluir ou atualizar
Apague o bloco do trabalho em `projects.js` (e, se quiser, os arquivos em `public/media/`).
Para trocar capa, título, descrição ou preço, é só editar o texto e publicar de novo.

### Categorias
Ficam no topo de `projects.js`. Categorias sem nenhum trabalho não aparecem nos filtros;
o site mostra uma frase discreta dizendo que você também faz esse tipo de vídeo.

---

## 2. Publicar de graça na Vercel (passo a passo)

Você vai precisar de uma conta no **GitHub** (guarda os arquivos) e na **Vercel** (coloca o site no ar).
As duas são gratuitas.

1. **Crie a conta no GitHub:** https://github.com/signup
2. **Crie um repositório:** clique em **New repository** (https://github.com/new),
   dê o nome `davi-films`, deixe **Public** ou **Private** e clique em **Create repository**.
3. **Envie os arquivos:** na página do repositório, clique em **uploading an existing file**.
   Descompacte o zip no seu computador e arraste **o conteúdo da pasta** `davi-films-site`
   (as pastas `public`, `src`, `scripts` e os arquivos `package.json`, `index.html`, `vite.config.js`, etc.).
   Clique em **Commit changes**.
   - O GitHub pelo navegador aceita arquivos de até 25 MB. Todos os vídeos deste projeto já estão abaixo disso.
   - Se der erro por muitos arquivos de uma vez, envie em duas levas (primeiro `src` e os arquivos soltos, depois `public`).
4. **Crie a conta na Vercel:** https://vercel.com/signup → **Continue with GitHub**. Escolha o plano **Hobby** (grátis).
5. **Importe o projeto:** no painel da Vercel, **Add New… → Project**, escolha o repositório `davi-films` e clique em **Import**.
6. A Vercel reconhece sozinha que é um projeto **Vite**. Não precisa mudar nada. Clique em **Deploy**.
7. Em cerca de 1 minuto o site estará no ar num endereço como `https://davi-films.vercel.app`.
   Você pode mudar esse nome em **Settings → Domains**.
8. **Último ajuste:** copie o endereço final para `url:` em `src/config/site.js`
   (assim o botão "Compartilhar" envia sempre o link certo).

**Para atualizar depois:** edite o arquivo direto no GitHub (abra o arquivo → ícone de lápis → **Commit changes**)
ou envie arquivos novos com **Add file → Upload files**. A Vercel publica a nova versão sozinha em cerca de 1 minuto.

**Limite do plano grátis:** 100 GB de transferência por mês. Cada vídeo do portfólio tem entre 7 e 22 MB,
então isso dá milhares de visualizações completas por mês. Se um dia o site crescer muito,
hospede os vídeos em um serviço de vídeo (Cloudinary, Bunny Stream) e coloque o link no campo `video`.

---

## 3. Rodar no computador (opcional, para quem quiser testar antes)

Precisa do Node.js 18 ou mais novo (https://nodejs.org).

```
npm install
npm run dev
```
Abra o endereço que aparecer (normalmente http://localhost:5173).

---

## Detalhes técnicos

- React 18 + Vite 5, sem bibliotecas extras. Cores e fontes (Fraunces + Inter Tight) do brand book.
- Vídeos carregam só quando necessário: capas leves na galeria, prévias de 5 s sem som ao passar o mouse
  (no celular tocam sozinhas quando o card aparece), vídeo completo só ao abrir o player.
- Player próprio: play/pausa, barra de tempo, volume, tela cheia (inclusive iPhone), anterior/próximo,
  atalhos de teclado (espaço, ← →, M, F, Esc) e link de compartilhamento de cada vídeo (`#projeto-id`).
- Funciona no navegador do Instagram: vídeos com `playsinline`, sem pop-ups e sem login.
- Cada vídeo aparece na proporção original (vertical, horizontal ou quadrado), sem cortes nem distorção.
