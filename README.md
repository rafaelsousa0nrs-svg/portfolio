# Rafael Nascimento — Portfólio (v2)

Site estático (HTML + CSS + JavaScript puro) para o GitHub Pages, com a mesma estrutura do site de referência (Tivo Creator), no visual claro e editorial do briefing.

```
index.html          Home: vídeo de abertura, destaques, serviços, processo, orçamento (formulário)
trabalhos.html      Trabalhos: marcas que confiam, abas por categoria, vídeo + descrição + ficha técnica
quem-sou.html       Quem sou: retrato, trajetória, o que faço
style.css           visual
script.js           interações
assets/js/config.js     SEUS DADOS: contato, vídeo de abertura, marcas, abas
assets/js/projects.js   SEUS PROJETOS e os links do Dropbox de cada vídeo
assets/images/          retrato
assets/logos/           logos das marcas (PNG/SVG)
LINKS-DROPBOX.csv       lista de todos os vídeos, onde estão no Dropbox e o link (para conferir)
```

## 1. Vídeos (já vinculados ao Dropbox)

**76 vídeos já estão ligados** ao site. Os links vêm do link público de *visualização* da pasta
`01 - PORTIFA - SUBIR SEMPRE QUE PUDER` (cada arquivo dentro dela tem seu próprio endereço).

⚠️ **Não desative o link de visualização dessa pasta** (o que termina em `rlkey=9bi5jo6v...`), senão os vídeos param de tocar no site.
O link de **edição** dessa pasta é outro e pode (e deve) ser desativado.

Faltam só os 7 arquivos de motion que estão na raiz do Dropbox (`Composição 1/2/3/3_1/5.mov`, `frase final.mov`, `frase final2.mov`).
Exporte-os em **MP4 (H.264)** para dentro da pasta `01 - PORTIFA`, abra a pasta pelo link público, clique com o botão direito no vídeo → copiar endereço do link, e cole em `"dropbox"` no `projects.js`.

Para um vídeo novo, o caminho é o mesmo: coloque o MP4 na pasta `01 - PORTIFA` (ou crie um link próprio do arquivo) e cole o link em `"dropbox"`. O site converte sozinho (`dl=0` → `raw=1`).

Dicas:
- Arquivos pesados (CEP 2,8 GB, LUMI 850 MB, BRASAL 778 MB, AEIS 315 MB, Festa Black 750 MB) demoram para começar. Vale exportar versões web (H.264 1080p, ~10–15 Mbps) e trocar o link.
- O Dropbox limita o tráfego diário de links públicos (conta Basic: 20 GB/dia). Se o site crescer, suba os principais no YouTube/Vimeo.
- **Vídeo de abertura da home**: `config.js → heroVideo` (hoje: IDK Chapada, 43 MB). Ideal: um showreel curto e leve.
- Ficaram de fora por não terem nome claro (estão na pasta e podem ser adicionados): `Timeline 2/5/23.mp4`, `montagem.mp4`, `conceito + montagem.mp4`, `PORTIFA/Sequência 01.mp4`.

## 2. Editar um projeto

```js
{
  "id": "sesc80",                  // único, sem espaços
  "title": "SESC 80",
  "client": "SESC",
  "year": "2025",
  "category": "films",             // ads | realtime | films | motion | social | photo
  "format": "horizontal",          // horizontal (16:9) ou vertical (9:16)
  "featured": true,                // true = aparece em "Trabalhos em destaque" na home
  "description": "Texto sobre o projeto.",
  "credits": [                     // Ficha técnica — adicione ou remova linhas
    { "role": "Direção", "names": "Rafael Nascimento" },
    { "role": "Captação", "names": "…" },
    { "role": "Edição",   "names": "…" }
  ],
  "note": "",                      // observação opcional
  "videos": [ { "title": "After Movie", "file": "…", "dropbox": "…" },
              { "title": "Highlights 01", "file": "…", "dropbox": "…" } ]
}
```

Projeto com vários vídeos (ex.: SESC 80, Federal Fight) mostra botões abaixo do player para trocar de vídeo.
A ordem no arquivo é a ordem no site. Para remover um projeto, apague o bloco inteiro.

## 3. O que ainda é placeholder

- `config.js`: e-mail, WhatsApp, telefone, Instagram, YouTube, cidade, **marcas** (só coloque marcas para as quais você trabalhou).
- `quem-sou.html`: os parágrafos marcados como placeholder, marcos da trajetória e o retrato.
- `projects.js`: ano, cliente, descrição e ficha técnica de cada projeto.

## 4. Formulário de orçamento

Não precisa de servidor: o botão **Enviar pelo WhatsApp** abre o WhatsApp com a mensagem pronta para o seu número, e **Enviar por e-mail** abre o e-mail do visitante já preenchido.

## 5. Publicar no GitHub Pages (pelo VS Code)

1. Abra a pasta no VS Code. Para testar, instale a extensão **Live Server** e clique em **Go Live**.
2. Crie um repositório público no GitHub e envie os arquivos (VS Code → Source Control → *Publish to GitHub*, ou no site do GitHub → *Add file → Upload files*).
3. No repositório: **Settings → Pages → Source: Deploy from a branch → `main` / `(root)` → Save**.
4. Em 1–2 minutos: `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.

## 6. Classificação dos vídeos

A separação nas abas foi feita pelos nomes e pastas do Dropbox (`01 - PORTIFA - SUBIR SEMPRE QUE PUDER` e vídeos soltos na raiz). Itens com "Formato a confirmar" merecem uma olhada. Ficaram de fora brutos, áudios, arquivos de projeto e arquivos sem nome claro (`Timeline 2/5/23`, `montagem`, `conceito + montagem`).
