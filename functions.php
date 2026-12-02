<?php
/** Integração do site WAITS com o WordPress. */
if (!defined('ABSPATH')) { exit; }

add_action('after_setup_theme', function () {
    add_theme_support('title-tag');
});

function waits_asset_url($path) {
    return get_template_directory_uri() . '/' . ltrim($path, '/');
}

// Permite acessar a galeria logo após ativar o tema, sem criar páginas.
add_filter('query_vars', function ($vars) {
    $vars[] = 'waits_view';
    return $vars;
});

function waits_is_gallery() {
    return 'galeria' === get_query_var('waits_view') || is_page('galeria');
}

function waits_gallery_url() {
    $page = get_page_by_path('galeria');
    if ($page && 'publish' === get_post_status($page)) {
        return get_permalink($page);
    }
    return add_query_arg('waits_view', 'galeria', home_url('/'));
}

add_filter('template_include', function ($template) {
    if (waits_is_gallery()) {
        return get_template_directory() . '/page-galeria.php';
    }
    return $template;
});

// Mantém a rota alternativa mesmo quando o WordPress normaliza URLs.
add_filter('redirect_canonical', function ($redirect) {
    return 'galeria' === get_query_var('waits_view') ? false : $redirect;
});

add_filter('pre_get_document_title', function ($title) {
    if (waits_is_gallery()) { return 'Galeria | WAITS'; }
    if (is_front_page()) { return 'WAITS — Água, ciência e tecnologia'; }
    return $title;
});

function waits_file_version($path) {
    return (string) filemtime(get_template_directory() . '/' . $path);
}

function waits_assets() {
    wp_enqueue_style('waits-main', waits_asset_url('css/style.css'), array(), waits_file_version('css/style.css'));

    if (waits_is_gallery()) {
        wp_enqueue_style('waits-gallery', waits_asset_url('css/gallery.css'), array('waits-main'), waits_file_version('css/gallery.css'));
        wp_enqueue_script('waits-gallery-data', waits_asset_url('js/gallery-data.js'), array(), waits_file_version('js/gallery-data.js'), true);
        wp_add_inline_script('waits-gallery-data', 'photos.push(...' . wp_json_encode(waits_published_photos(), JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) . ');', 'after');
        wp_enqueue_script('waits-gallery', waits_asset_url('js/gallery.js'), array('waits-gallery-data'), waits_file_version('js/gallery.js'), true);
    } elseif (is_front_page()) {
        wp_enqueue_script('waits-main', waits_asset_url('js/main.js'), array(), waits_file_version('js/main.js'), true);
        wp_enqueue_script('waits-summary', waits_asset_url('js/summary.js'), array(), waits_file_version('js/summary.js'), true);
    }
}
add_action('wp_enqueue_scripts', 'waits_assets');

// Conteúdo institucional dinâmico. Mantido no tema para instalação em um único ZIP.
require_once get_template_directory() . '/inc/editorial.php';

require_once get_template_directory() . '/inc/photos.php';
