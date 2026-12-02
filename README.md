# WAITS — tema WordPress

Adaptado do commit `dddc03f5754a188fc7242bab52393a7dd16ba799` do repositório https://github.com/arthurCanan/motionWaits-.

## Instalação

1. No painel WordPress, acesse Aparência > Temas > Adicionar novo > Enviar tema.
2. Selecione `WAITS_WordPress.zip`, instale e ative o tema WAITS.
3. Abra o endereço principal do WordPress. O template `front-page.php` renderiza o site institucional. O link Galeria funciona imediatamente pela rota `?waits_view=galeria`.
4. Opcional: crie e publique uma página com slug `galeria` para obter uma URL de página nativa. O tema detecta essa página automaticamente.

Se o envio pelo painel estiver bloqueado, extraia a pasta `waits` para `wp-content/themes/` no servidor e ative o tema pelo painel.

## Estrutura

- `front-page.php`: página inicial original renderizada pelo PHP.
- `page-galeria.php`: galeria original renderizada pelo PHP.
- `functions.php`: registro de estilos/scripts, URLs e rota da galeria.
- `index.php`: fallback para páginas e posts convencionais.
- `style.css`: identificação do tema.
- `css/`, `js/`, `img/`, `docs/`: estilos, scripts, 54 fotos e 2 documentos originais.

O conteúdo institucional permanece nos templates, e as fotos em `js/gallery-data.js`, não no banco de dados do WordPress. Motion 12.23.24 continua sendo importado via CDN e requer acesso à internet para as animações. A navegação e a troca de fotos continuam funcionando sem Motion.

O tema não exige plugins, npm, alteração de banco de dados ou configuração de permalink. Valide a instalação no WordPress do servidor de destino; a conversão foi verificada localmente, não em uma instalação real do servidor do IFRS.

## Gerenciamento editorial (v1.1.0)
- Atualize o tema pelo painel, substituindo a versão anterior. As 54 fotografias e os dois PDFs originais permanecem no tema.
- Em Usuários > Adicionar novo, atribua a função Pesquisador WAITS ou Professor WAITS. A função Administrador também tem acesso. Não habilite cadastro público para funções privilegiadas.
- O link Área do pesquisador utiliza o login nativo do WordPress. Os formulários são renderizados no servidor somente para usuários autorizados.
- Pesquisadores enviam publicações e notícias para revisão; professores e administradores publicam diretamente. Para aprovar, abra Publicações ou Notícias no painel, revise o item pendente e publique. Os metadados científicos enviados aparecem na tela de revisão (somente leitura).
- Novos conteúdos são armazenados no banco do WordPress; PDFs na biblioteca de mídia. Os dois PDFs históricos e seus resumos originais permanecem intactos. Notícias são um tipo de conteúdo próprio para não misturar posts de exemplo do WordPress.
- Os formulários usam nonce, verificação de capacidades no servidor e validação de PDF. Arquivos de mídia do WordPress não são privados por padrão, mesmo enquanto o conteúdo está pendente; não envie documentos sigilosos. Use HTTPS para login em produção.
- O gerenciamento está no tema para facilitar a instalação em um ZIP; em produção, recomenda-se mover o código editorial para um plugin independente.

## Versão 1.2.0 — publicações e galeria
- Notícias e publicações compartilham a mesma seção na página inicial. Os tipos de conteúdo anteriores continuam registrados, preservando os registros existentes.
- Na galeria, usuários autorizados podem adicionar uma fotografia por envio, com descrição, crédito, acervo e tema. As fotos publicadas entram no catálogo original e nos álbuns automaticamente, inclusive nos quatro carrosséis e no visualizador. As fotos originais permanecem intactas.
- Pesquisadores enviam fotos para revisão; professores e administradores podem publicar diretamente ou aprovar em Fotografias no painel. Formatos aceitos: JPEG, PNG e WebP, até o limite do servidor e 40 megapixels. Os arquivos da biblioteca de mídia não são privados enquanto pendentes.
- A atualização das permissões é automática ao substituir o tema. Não é necessário reinstalar usuários ou apagar conteúdo. Teste o envio e aprovação no WordPress de destino.
