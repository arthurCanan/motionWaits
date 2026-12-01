# WAITS — site institucional

Site estático responsivo em português, baseado nos dois resumos científicos e nas 15 fotografias fornecidas. HTML, CSS e JavaScript nativos. A identidade visual (ondas, paleta e símbolo gráfico provisório) é uma proposta de design, não uma marca oficial verificada.

## Executar

```sh
python3 -m http.server 8000
```

Execute dentro deste diretório e abra http://localhost:8000. O site não requer backend nem npm. Motion é importado de uma CDN, portanto as animações dependem de acesso à internet; navegação e galeria não dependem da biblioteca. A preferência de movimento reduzido é respeitada.

## Estrutura
- `index.html`: conteúdo e navegação
- `css/style.css`: identidade visual e responsividade
- `js/main.js`: galeria, menu, lightbox e Motion
- `img/`: 15 fotografias fornecidas, convertidas para WebP
- `docs/`: resumos originais de 2024 e 2025

## Observações editoriais
- A pesquisa de campo de 2025 é apresentada como estudo do IFRS, sem atribuir suas medições ao protótipo WAITS.
- O estado atual do protótipo não foi confirmado. O resumo de 2024 relata melhorias investigadas e implementação comprometida pelas enchentes.
- As legendas descrevem o que aparece nas fotografias, sem atribuir datas, locais ou identidades não confirmados.
- Não foram adicionados contatos, equipe atual, logotipos oficiais, dados ao vivo ou resultados não fornecidos.
- Antes de publicação pública, confirmar autorização de uso das fotografias e aprovação institucional da identidade e dos textos.

## Galeria independente
A página `galeria.html` contém carrossel coverflow, filtros, grade de cartões com tilt, visualizador animado e navegação por teclado/toque. `js/gallery-data.js` é o catálogo editável. As 15 imagens fornecidas são locais; a imagem histórica de 2018 é uma referência remota indexada, cujo download não foi possível. Os links institucionais estão na seção Memória do projeto. O álbum do Facebook exige acesso e a foto de equipe do Cégep retornou 404. Não há cópia local dessas imagens externas. Confirme a disponibilidade e autorização de reprodução antes de publicar. As animações são implementações próprias inspiradas nos exemplos Motion, sem componentes Motion+.

## Versão 3
- Paleta predominantemente azul, verde como acento.
- Hero com cinco imagens locais, crossfade a cada 6,5 segundos e controles manuais.
- Ondas Motion: 10 e 7,5 segundos.
- Tilt: área de interação estática, superfície interna com rotação CSS e transição suave.
- 39 novas imagens locais em WebP; 54 locais no total, mais um registro externo. Legendas descritivas, sem datas ou identidades presumidas.

## Versão 4
Hero com cinco elementos img locais, paleta azul e verde, visualizador corrigido, 54 fotos em álbuns por origem e tema, quatro modos de carrossel e dois modos de grade. Resumos ampliados em diálogos com Motion. A classificação PoaLab/laboratório é temática, sem confirmação individual do local. O registro remoto indisponível foi removido. Testes de sintaxe e integridade das fotos concluídos; Chromium bloqueou navegação no ambiente de teste.
