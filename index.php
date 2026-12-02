<?php
/** Template padrão do WordPress (posts, páginas e arquivos não específicos). */
if (!defined('ABSPATH')) { exit; }
?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<header><nav class="wrap nav" aria-label="Navegação principal">
    <a class="brand" href="<?php echo esc_url(home_url('/')); ?>">WAITS<span>.</span></a>
    <a class="text-link" href="<?php echo esc_url(waits_gallery_url()); ?>">Galeria ↗</a>
</nav></header>
<main class="wrap section">
<?php if (have_posts()) : while (have_posts()) : the_post(); ?>
    <article>
        <h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
        <?php the_content(); ?>
    </article>
<?php endwhile; the_posts_pagination(); else : ?>
    <h1>Conteúdo não encontrado</h1>
    <p><a class="text-link" href="<?php echo esc_url(home_url('/')); ?>">Voltar ao projeto ↗</a></p>
<?php endif; ?>
</main>
<footer><div class="wrap footer"><a class="brand" href="<?php echo esc_url(home_url('/')); ?>">WAITS<span>.</span></a></div></footer>
<?php wp_footer(); ?>
</body>
</html>
