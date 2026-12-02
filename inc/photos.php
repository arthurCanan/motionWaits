<?php
if (!defined('ABSPATH')) { exit; }

function waits_photo_groups() {
    return array('brasil' => 'Equipe brasileira', 'canada' => 'Intercâmbio canadense');
}
function waits_photo_themes() {
    return array('lab' => 'Laboratório / PoaLab', 'sala' => 'Salas e apresentações', 'rio' => 'Rio e trabalho de campo', 'memoria' => 'Memórias do projeto');
}
function waits_photo_form() {
    if (!waits_can_submit('waits_foto')) { return; }
    $publish = current_user_can(get_post_type_object('waits_foto')->cap->publish_posts);
    ?>
    <div id="adicionar-foto">
    <?php waits_editorial_notice('waits_foto'); ?>
    <details class="editorial-form">
      <summary><span>Adicionar fotografia</span><span aria-hidden="true" class="editorial-plus">+</span></summary>
      <div class="editorial-form-body">
        <div><div class="eyebrow">WAITS / ACERVO FOTOGRÁFICO</div><h3>Um novo registro.</h3><p><?php echo $publish ? 'A fotografia será integrada ao acervo e aos álbuns correspondentes.' : 'A fotografia será enviada para revisão de um professor antes de aparecer na galeria.'; ?></p></div>
        <form method="post" enctype="multipart/form-data" action="<?php echo esc_url(admin_url('admin-post.php')); ?>">
          <input type="hidden" name="action" value="waits_submit_photo">
          <?php wp_nonce_field('waits_submit_photo', 'waits_nonce'); ?>
          <label for="waits-photo-title">Título / descrição da fotografia</label>
          <input id="waits-photo-title" name="waits_title" type="text" maxlength="300" required>
          <small>Descreva o que aparece na foto. Este texto também será usado como descrição alternativa.</small>
          <label for="waits-photo-credit">Crédito ou origem</label>
          <input id="waits-photo-credit" name="waits_credit" type="text" maxlength="300" required>
          <label for="waits-photo-group">Acervo</label>
          <select id="waits-photo-group" name="waits_group" required><option value="">Selecione o acervo</option><?php foreach (waits_photo_groups() as $key => $label) { echo '<option value="' . esc_attr($key) . '">' . esc_html($label) . '</option>'; } ?></select>
          <label for="waits-photo-theme">Tema / álbum</label>
          <select id="waits-photo-theme" name="waits_theme" required><option value="">Selecione o tema</option><?php foreach (waits_photo_themes() as $key => $label) { echo '<option value="' . esc_attr($key) . '">' . esc_html($label) . '</option>'; } ?></select>
          <label for="waits-photo-file">Fotografia</label>
          <input id="waits-photo-file" name="waits_image" type="file" accept="image/jpeg,image/png,image/webp" required>
          <small>JPG, PNG ou WebP. Limite do servidor: <?php echo esc_html(size_format(wp_max_upload_size())); ?>.</small>
          <button type="submit" class="button editorial-submit"><?php echo $publish ? 'Publicar fotografia' : 'Enviar para revisão'; ?> <span aria-hidden="true">↗</span></button>
        </form>
      </div>
    </details>
    </div>
    <?php
}
add_action('admin_post_nopriv_waits_submit_photo', function () { auth_redirect(); exit; });
add_action('admin_post_waits_submit_photo', function () {
    if (!isset($_SERVER['REQUEST_METHOD']) || $_SERVER['REQUEST_METHOD'] !== 'POST') { wp_die('Método não permitido.', '', array('response' => 405)); }
    if (!waits_can_submit('waits_foto')) { wp_die('Você não tem permissão para adicionar fotos.', '', array('response' => 403)); }
    check_admin_referer('waits_submit_photo', 'waits_nonce');
    $title = sanitize_text_field(waits_input('waits_title'));
    $credit = sanitize_text_field(waits_input('waits_credit'));
    $group = sanitize_key(waits_input('waits_group'));
    $theme = sanitize_key(waits_input('waits_theme'));
    if (!$title || !$credit || strlen($title) > 1200 || strlen($credit) > 1200 || !isset(waits_photo_groups()[$group], waits_photo_themes()[$theme])) { waits_editorial_redirect('waits_foto', 'invalid'); }
    $file = isset($_FILES['waits_image']) ? $_FILES['waits_image'] : null;
    if (!is_array($file) || !isset($file['error'], $file['size'], $file['name'], $file['tmp_name']) || $file['error'] !== UPLOAD_ERR_OK || !is_string($file['name']) || !is_string($file['tmp_name']) || !is_uploaded_file($file['tmp_name']) || $file['size'] <= 0 || $file['size'] > wp_max_upload_size()) { waits_editorial_redirect('waits_foto', 'file'); }
    $mimes = array('jpg|jpeg|jpe' => 'image/jpeg', 'png' => 'image/png', 'webp' => 'image/webp');
    $checked = wp_check_filetype_and_ext($file['tmp_name'], $file['name'], $mimes);
    $size = @getimagesize($file['tmp_name']);
    if (!$size || empty($checked['ext']) || empty($checked['type']) || !in_array($checked['type'], $mimes, true) || $size['mime'] !== $checked['type'] || $size[0] * $size[1] > 40000000) { waits_editorial_redirect('waits_foto', 'file'); }
    $id = wp_insert_post(array('post_type' => 'waits_foto', 'post_title' => wp_slash($title), 'post_author' => get_current_user_id(), 'post_status' => 'draft'), true);
    if (is_wp_error($id) || !$id) { waits_editorial_redirect('waits_foto', 'error'); }
    require_once ABSPATH . 'wp-admin/includes/file.php';
    require_once ABSPATH . 'wp-admin/includes/media.php';
    require_once ABSPATH . 'wp-admin/includes/image.php';
    $attachment = media_handle_upload('waits_image', $id, array(), array('test_form' => false, 'mimes' => $mimes));
    if (is_wp_error($attachment) || !$attachment) { wp_delete_post($id, true); waits_editorial_redirect('waits_foto', 'file'); }
    update_post_meta($attachment, '_wp_attachment_image_alt', wp_slash($title));
    update_post_meta($id, '_waits_photo_attachment', $attachment);
    update_post_meta($id, '_waits_photo_credit', wp_slash($credit));
    update_post_meta($id, '_waits_photo_group', $group);
    update_post_meta($id, '_waits_photo_theme', $theme);
    $status = current_user_can(get_post_type_object('waits_foto')->cap->publish_posts) ? 'publish' : 'pending';
    $result = wp_update_post(array('ID' => $id, 'post_status' => $status), true);
    if (is_wp_error($result) || !$result) { wp_delete_attachment($attachment, true); wp_delete_post($id, true); waits_editorial_redirect('waits_foto', 'error'); }
    waits_editorial_redirect('waits_foto', $status === 'publish' ? 'published' : 'pending');
});

function waits_published_photos() {
    $query = new WP_Query(array('post_type' => 'waits_foto', 'post_status' => 'publish', 'posts_per_page' => -1, 'orderby' => 'date', 'order' => 'DESC', 'no_found_rows' => true));
    $photos = array();
    foreach ($query->posts as $post) {
        $id = (int)get_post_meta($post->ID, '_waits_photo_attachment', true);
        $group = get_post_meta($post->ID, '_waits_photo_group', true);
        $theme = get_post_meta($post->ID, '_waits_photo_theme', true);
        if (!$id || !wp_attachment_is_image($id) || !isset(waits_photo_groups()[$group], waits_photo_themes()[$theme])) { continue; }
        $src = wp_get_attachment_image_url($id, 'large') ?: wp_get_attachment_url($id);
        $full = wp_get_attachment_image_url($id, 'full') ?: $src;
        if (!$src) { continue; }
        $photos[] = array('src' => esc_url_raw($src), 'full' => esc_url_raw($full), 'title' => get_the_title($post), 'credit' => get_post_meta($post->ID, '_waits_photo_credit', true), 'group' => $group, 'theme' => $theme);
    }
    return $photos;
}
add_action('add_meta_boxes_waits_foto', function () {
    add_meta_box('waits_photo_details', 'Fotografia e classificação', function ($post) {
        $id = (int)get_post_meta($post->ID, '_waits_photo_attachment', true);
        $group = get_post_meta($post->ID, '_waits_photo_group', true);
        $theme = get_post_meta($post->ID, '_waits_photo_theme', true);
        echo '<p><strong>Crédito:</strong> ' . esc_html(get_post_meta($post->ID, '_waits_photo_credit', true)) . '</p>';
        echo '<p><strong>Acervo:</strong> ' . esc_html(waits_photo_groups()[$group] ?? '') . '<br><strong>Tema:</strong> ' . esc_html(waits_photo_themes()[$theme] ?? '') . '</p>';
        if ($id) { echo wp_get_attachment_image($id, 'medium'); }
        echo '<p>Revise o registro e publique para exibi-lo na galeria.</p>';
    }, 'waits_foto', 'normal');
});
