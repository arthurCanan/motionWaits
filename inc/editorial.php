<?php
if (!defined('ABSPATH')) { exit; }

function waits_editorial_types() {
    return array(
        'waits_publicacao' => array('publicacao', 'publicacoes', 'Publicação', 'Publicações', 'dashicons-book'),
        'waits_noticia' => array('noticia', 'noticias', 'Notícia', 'Notícias', 'dashicons-admin-post'),
        'waits_foto' => array('foto', 'fotos', 'Fotografia', 'Fotografias', 'dashicons-format-gallery'),
    );
}
add_action('init', function () {
    foreach (waits_editorial_types() as $type => $def) {
        register_post_type($type, array(
            'labels' => array('name' => $def[3], 'singular_name' => $def[2], 'add_new_item' => 'Adicionar ' . $def[2], 'edit_item' => 'Editar ' . $def[2]),
            'public' => false, 'show_ui' => true, 'show_in_menu' => true,
            'show_in_rest' => false, 'menu_icon' => $def[4],
            'supports' => $type === 'waits_foto' ? array('title', 'author') : array('title', 'editor', 'author', 'revisions'),
            'capability_type' => array('waits_' . $def[0], 'waits_' . $def[1]),
            'map_meta_cap' => true,
        ));
    }
}, 5);

// Migração idempotente: também roda quando um tema ativo é substituído por ZIP.
add_action('init', function () {
    if (get_option('waits_editorial_schema') === '2') { return; }
    add_role('waits_pesquisador', 'Pesquisador WAITS', array('read' => true));
    add_role('waits_professor', 'Professor WAITS', array('read' => true));
    foreach (array('waits_pesquisador', 'waits_professor', 'administrator') as $name) {
        $role = get_role($name);
        if (!$role) { continue; }
        $role->add_cap('upload_files');
        foreach (waits_editorial_types() as $type => $def) {
            $obj = get_post_type_object($type);
            foreach (array('edit_posts', 'create_posts', 'delete_posts') as $cap) {
                $role->add_cap($obj->cap->$cap);
            }
            if ($name !== 'waits_pesquisador') {
                foreach (array('publish_posts', 'edit_others_posts', 'edit_published_posts', 'edit_private_posts', 'read_private_posts', 'delete_others_posts', 'delete_published_posts', 'delete_private_posts') as $cap) {
                    $role->add_cap($obj->cap->$cap);
                }
            }
        }
    }
    update_option('waits_editorial_schema', '2');
}, 20);

function waits_can_submit($type) {
    $obj = get_post_type_object($type);
    return is_user_logged_in() && $obj && current_user_can($obj->cap->create_posts) && (!in_array($type, array('waits_publicacao', 'waits_foto'), true) || current_user_can('upload_files'));
}
function waits_login_link($return_url = '') {
    $return_url = $return_url ?: home_url('/');
    if (!is_user_logged_in()) {
        echo '<a class="editorial-access" href="' . esc_url(wp_login_url($return_url)) . '">Área do pesquisador ↗</a>';
        return;
    }
    $user = wp_get_current_user();
    echo '<span class="editorial-account">' . esc_html($user->display_name) . ' · <a href="' . esc_url(wp_logout_url($return_url)) . '">Sair</a></span>';
}
function waits_editorial_notice($type) {
    if (!waits_can_submit($type) || !isset($_GET['waits_status'], $_GET['waits_type']) || !is_string($_GET['waits_status']) || !is_string($_GET['waits_type']) || sanitize_key(wp_unslash($_GET['waits_type'])) !== $type) { return; }
    $messages = array('published' => 'Conteúdo publicado.', 'pending' => 'Conteúdo enviado para revisão de um professor.', 'invalid' => 'Confira os campos obrigatórios e tente novamente.', 'file' => 'Não foi possível enviar o arquivo. Confira o formato e o limite de upload.', 'error' => 'Não foi possível salvar. Tente novamente.');
    $status = sanitize_key(wp_unslash($_GET['waits_status']));
    if (isset($messages[$status])) { echo '<p class="editorial-notice" role="status">' . esc_html($messages[$status]) . '</p>'; }
}
function waits_editorial_form($type) {
    if (!waits_can_submit($type)) { return; }
    $publication = $type === 'waits_publicacao';
    $label = $publication ? 'publicação' : 'notícia';
    $obj = get_post_type_object($type);
    $publish = current_user_can($obj->cap->publish_posts);
    waits_editorial_notice($type);
    ?>
    <details class="editorial-form" id="<?php echo esc_attr($type); ?>-form">
      <summary><span>Adicionar <?php echo esc_html($label); ?></span><span aria-hidden="true" class="editorial-plus">+</span></summary>
      <div class="editorial-form-body">
        <div><div class="eyebrow">WAITS / ÁREA DO PESQUISADOR</div><h3>Nova <?php echo esc_html($label); ?>.</h3><p><?php echo $publish ? 'O conteúdo ficará disponível no site após a publicação.' : 'O conteúdo será encaminhado para revisão antes de aparecer no site.'; ?></p></div>
        <form method="post" enctype="multipart/form-data" action="<?php echo esc_url(admin_url('admin-post.php')); ?>">
          <input type="hidden" name="action" value="waits_submit_content">
          <input type="hidden" name="waits_type" value="<?php echo esc_attr($type); ?>">
          <?php wp_nonce_field('waits_submit_' . $type, 'waits_nonce'); ?>
          <label for="<?php echo esc_attr($type); ?>-title">Título</label>
          <input id="<?php echo esc_attr($type); ?>-title" name="waits_title" type="text" required maxlength="300">
          <?php if ($publication) : ?>
          <div class="editorial-fields"><div><label for="waits-year">Ano</label><input id="waits-year" name="waits_year" type="number" min="1900" max="<?php echo esc_attr((int) gmdate('Y') + 1); ?>" value="<?php echo esc_attr(gmdate('Y')); ?>" required></div><div><label for="waits-authors">Autores</label><input id="waits-authors" name="waits_authors" type="text" maxlength="500" required></div></div>
          <?php endif; ?>
          <label for="<?php echo esc_attr($type); ?>-body"><?php echo $publication ? 'Resumo científico' : 'Texto da notícia'; ?></label>
          <textarea id="<?php echo esc_attr($type); ?>-body" name="waits_body" rows="7" maxlength="30000" required></textarea>
          <?php if ($publication) : ?><label for="waits-pdf">Documento oficial (PDF)</label><input id="waits-pdf" name="waits_pdf" type="file" accept="application/pdf,.pdf" required><small>Limite do servidor: <?php echo esc_html(size_format(wp_max_upload_size())); ?>.</small><?php endif; ?>
          <button type="submit" class="button editorial-submit"><?php echo $publish ? 'Publicar' : 'Enviar para revisão'; ?> <span aria-hidden="true">↗</span></button>
        </form>
      </div>
    </details>
    <?php
}
function waits_editorial_redirect($type, $status) {
    $anchor = $type === 'waits_foto' ? 'adicionar-foto' : 'publicacoes';
    $url = $type === 'waits_foto' ? waits_gallery_url() : home_url('/');
    wp_safe_redirect(add_query_arg(array('waits_status' => $status, 'waits_type' => $type), $url) . '#' . $anchor);
    exit;
}
function waits_input($name) {
    return isset($_POST[$name]) && is_string($_POST[$name]) ? wp_unslash($_POST[$name]) : '';
}
add_action('admin_post_nopriv_waits_submit_content', function () { auth_redirect(); exit; });
add_action('admin_post_waits_submit_content', function () {
    if (!isset($_SERVER['REQUEST_METHOD']) || $_SERVER['REQUEST_METHOD'] !== 'POST') { wp_die('Método não permitido.', '', array('response' => 405)); }
    $type = sanitize_key(waits_input('waits_type'));
    if (!in_array($type, array('waits_publicacao', 'waits_noticia'), true) || !waits_can_submit($type)) { wp_die('Você não tem permissão para cadastrar este conteúdo.', '', array('response' => 403)); }
    check_admin_referer('waits_submit_' . $type, 'waits_nonce');
    $title = sanitize_text_field(waits_input('waits_title'));
    $body = sanitize_textarea_field(waits_input('waits_body'));
    $year = waits_input('waits_year');
    $authors = sanitize_text_field(waits_input('waits_authors'));
    if (!$title || !$body || strlen($title) > 1200 || strlen($body) > 120000) { waits_editorial_redirect($type, 'invalid'); }
    if ($type === 'waits_publicacao') {
        if (!preg_match('/^\d{4}$/D', $year) || (int)$year < 1900 || (int)$year > (int)gmdate('Y') + 1 || !$authors || strlen($authors) > 2000) { waits_editorial_redirect($type, 'invalid'); }
        $file = isset($_FILES['waits_pdf']) ? $_FILES['waits_pdf'] : null;
        if (!is_array($file) || !isset($file['error'], $file['size'], $file['name'], $file['tmp_name']) || $file['error'] !== UPLOAD_ERR_OK || !is_string($file['name']) || !is_string($file['tmp_name']) || !is_uploaded_file($file['tmp_name']) || $file['size'] > wp_max_upload_size() || strtolower(pathinfo($file['name'], PATHINFO_EXTENSION)) !== 'pdf' || file_get_contents($file['tmp_name'], false, null, 0, 5) !== '%PDF-') { waits_editorial_redirect($type, 'file'); }
    }
    $obj = get_post_type_object($type);
    $status = current_user_can($obj->cap->publish_posts) ? 'publish' : 'pending';
    // Cria rascunho primeiro; não torna conteúdo incompleto público.
    $id = wp_insert_post(array('post_type' => $type, 'post_title' => wp_slash($title), 'post_content' => wp_slash($body), 'post_author' => get_current_user_id(), 'post_status' => 'draft'), true);
    if (is_wp_error($id) || !$id) { waits_editorial_redirect($type, 'error'); }
    $attachment = 0;
    if ($type === 'waits_publicacao') {
        require_once ABSPATH . 'wp-admin/includes/file.php';
        require_once ABSPATH . 'wp-admin/includes/media.php';
        require_once ABSPATH . 'wp-admin/includes/image.php';
        $attachment = media_handle_upload('waits_pdf', $id, array(), array('test_form' => false, 'mimes' => array('pdf' => 'application/pdf')));
        if (is_wp_error($attachment)) { wp_delete_post($id, true); waits_editorial_redirect($type, 'file'); }
        update_post_meta($id, '_waits_year', (int)$year);
        update_post_meta($id, '_waits_authors', wp_slash($authors));
        update_post_meta($id, '_waits_pdf', $attachment);
    }
    $result = wp_update_post(array('ID' => $id, 'post_status' => $status), true);
    if (is_wp_error($result) || !$result) {
        if ($attachment) { wp_delete_attachment($attachment, true); }
        wp_delete_post($id, true); waits_editorial_redirect($type, 'error');
    }
    waits_editorial_redirect($type, $status === 'publish' ? 'published' : 'pending');
});

function waits_render_entries() {
    $query = new WP_Query(array('post_type' => array('waits_publicacao', 'waits_noticia'), 'post_status' => 'publish', 'posts_per_page' => -1, 'orderby' => 'date', 'order' => 'DESC', 'no_found_rows' => true));
    foreach ($query->posts as $entry) {
        $is_publication = $entry->post_type === 'waits_publicacao';
        $pdf = $is_publication ? wp_get_attachment_url((int)get_post_meta($entry->ID, '_waits_pdf', true)) : false;
        $year = $is_publication ? get_post_meta($entry->ID, '_waits_year', true) : get_the_date('Y', $entry);
        $authors = $is_publication ? get_post_meta($entry->ID, '_waits_authors', true) : '';
        ?>
        <article class="editorial-entry" data-reveal><span class="editorial-date"><?php echo esc_html($year); ?></span><div><small class="editorial-kind"><?php echo $is_publication ? 'PUBLICAÇÃO CIENTÍFICA' : esc_html('NOTÍCIA · ' . get_the_date('d/m/Y', $entry)); ?></small><h3><?php echo esc_html(get_the_title($entry)); ?></h3><?php if ($authors) : ?><p class="editorial-authors"><?php echo esc_html($authors); ?></p><?php endif; ?>
        <details class="editorial-reading"><summary><?php echo $is_publication ? 'Ler resumo' : 'Ler notícia'; ?> ↓</summary><div><?php echo wp_kses_post(wpautop($entry->post_content)); ?></div></details>
        <?php if ($pdf) : ?><a class="text-link" href="<?php echo esc_url($pdf); ?>" target="_blank" rel="noopener">Abrir documento oficial (PDF) ↗</a><?php endif; ?>
        <?php if (current_user_can('edit_post', $entry->ID)) : ?><a class="editorial-edit" href="<?php echo esc_url(get_edit_post_link($entry->ID, 'raw')); ?>">Editar ↗</a><?php endif; ?></div></article>
        <?php
    }
}
// Exibe os metadados enviados no painel de revisão sem permitir edição insegura.
add_action('add_meta_boxes_waits_publicacao', function () {
    add_meta_box('waits_publication_details', 'Dados científicos', function ($post) {
        echo '<p><strong>Ano:</strong> ' . esc_html(get_post_meta($post->ID, '_waits_year', true)) . '</p><p><strong>Autores:</strong> ' . esc_html(get_post_meta($post->ID, '_waits_authors', true)) . '</p>';
        $url = wp_get_attachment_url((int)get_post_meta($post->ID, '_waits_pdf', true));
        if ($url) { echo '<p><a target="_blank" rel="noopener" href="' . esc_url($url) . '">Abrir PDF enviado</a></p>'; }
    }, 'waits_publicacao', 'normal');
});
