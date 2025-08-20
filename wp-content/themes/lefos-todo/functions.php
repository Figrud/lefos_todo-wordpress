<?php
/**
 * Lefos Todo Theme Functions
 * 
 * Εδώ θα προσθέτουμε όλες τις functions του theme μας
 */

// Απαγορεύουμε άμεση πρόσβαση
if (!defined('ABSPATH')) {
    exit;
}

/**
 * Theme Setup - Ρυθμίσεις βασικών χαρακτηριστικών του theme
 */
function lefos_todo_theme_setup() {
    // Προσθήκη υποστήριξης για title tag
    add_theme_support('title-tag');
    
    // Προσθήκη υποστήριξης για post thumbnails
    add_theme_support('post-thumbnails');
    
    // Προσθήκη υποστήριξης για HTML5
    add_theme_support('html5', array(
        'search-form',
        'comment-form', 
        'comment-list',
        'gallery',
        'caption'
    ));
}
add_action('after_setup_theme', 'lefos_todo_theme_setup');

/**
 * Enqueue Scripts and Styles - Φόρτωση CSS και JS αρχείων
 */
function lefos_todo_scripts() {
    // Φόρτωση main CSS
    wp_enqueue_style(
        'lefos-todo-style', 
        get_template_directory_uri() . '/assets/css/main.css',
        array(),
        '1.0.0'
    );
    
    // Φόρτωση main JS
    wp_enqueue_script(
        'lefos-todo-script',
        get_template_directory_uri() . '/assets/js/main.js',
        array('jquery'),
        '1.0.0',
        true
    );
    
    // Περνάμε δεδομένα στο JavaScript
    wp_localize_script('lefos-todo-script', 'lefos_ajax', array(
        'ajax_url' => admin_url('admin-ajax.php'),
        'nonce' => wp_create_nonce('lefos_todo_nonce')
    ));
}
add_action('wp_enqueue_scripts', 'lefos_todo_scripts');
?>
