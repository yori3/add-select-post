<?php
/**
 * Plugin Name: Add Select Post
 * Description: 任意の投稿のリンクカードを本文に出力するブロック
 * Version: 1.0.0
 * Requires at least: 6.7
 * Requires PHP: 8.3
 * Text Domain: add-select-post
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

class Add_Select_Post {

    public function __construct() {
        add_action( 'init', array( $this, 'register_block' ) );
    }

    public function register_block(): void {
        register_block_type(
            __DIR__ . '/build',
            [ 'render_callback' => [ $this, 'render_block' ] ]
        );
    }

    public function render_block( array $attributes ): string {
        $post_id = (int) ( $attributes['postId'] ?? 0 );
        if ( $post_id <= 0 ) {
            return '';
        }

        $post = get_post( $post_id );
        if ( ! $post || 'publish' !== $post->post_status ) {
            return '';
        }

        $title     = get_the_title( $post );
        $permalink = get_permalink( $post );
        $thumb     = has_post_thumbnail( $post )
            ? get_the_post_thumbnail( $post, 'medium', [ 'class' => 'my-block-relatedPostCard__image' ] )
            : '';
        $excerpt   = ! empty( $post->post_excerpt )
            ? wp_strip_all_tags( $post->post_excerpt )
            : wp_trim_words( wp_strip_all_tags( $post->post_content ), 55, '...' );

        $wrapper = get_block_wrapper_attributes();

        ob_start(); ?>
        <a href="<?php echo esc_url( $permalink ); ?>" <?php echo $wrapper; ?>>
            <div class="my-block-relatedPostCard">
                <div class="my-block-relatedPostCard__thumb"><?php echo $thumb; ?></div>
                <div class="my-block-relatedPostCard__content">
                    <h3 class="my-block-relatedPostCard__title"><?php echo esc_html( $title ); ?></h3>
                    <p class="my-block-relatedPostCard__excerpt"><?php echo esc_html( $excerpt ); ?></p>
                </div>
            </div>
        </a>
        <?php return ob_get_clean();
    }
}

new Add_Select_Post();
