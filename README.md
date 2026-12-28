# Rafael Nascimento, vídeo maker e motion

Site estático, sem instalação. Os vídeos tocam por link do Dropbox, do Vimeo e do Instagram: nenhum fica neste repositório.

## Publicar
Settings, Pages, Source "Deploy from a branch", branch `main`, pasta `/ (root)`.

## Editar
Abra `index.html` e procure "Edite aqui":

- `WHATSAPP`: número com DDI e DDD, só dígitos. O botão de orçamento passa a abrir o WhatsApp.
- `WORKS`: projetos. `v` é o vídeo no Vimeo, `p` é o número do vídeo em `videos.js`.
- `LOOP`: vídeos da abertura.
- `ROLOS`: rolos do projetor.
- `INSTA`: reels do Instagram.

`videos.js` guarda os links do Dropbox. Capas: `img/v<número>.jpg` (verticais) e `img/w<número>.jpg` (horizontais).

Não desative o link de visualização da pasta do Dropbox, ou os vídeos param de tocar.
