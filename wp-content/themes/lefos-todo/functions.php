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

/**
 * Custom Post Type για Todos
 * Δημιουργούμε έναν ειδικό τύπο περιεχομένου για τα todos
 */
function lefos_todo_register_post_type() {
    $labels = array(
        'name' => 'Todos',
        'singular_name' => 'Todo',
        'menu_name' => 'Lefos Todos',
        'add_new' => 'Add New Todo',
        'add_new_item' => 'Add New Todo',
        'edit_item' => 'Edit Todo',
        'new_item' => 'New Todo',
        'view_item' => 'View Todo',
        'search_items' => 'Search Todos',
        'not_found' => 'No todos found',
        'not_found_in_trash' => 'No todos found in trash'
    );
    
    $args = array(
        'labels' => $labels,
        'public' => false, // Δεν θέλουμε να φαίνονται στο frontend
        'show_ui' => true, // Θέλουμε να φαίνονται στο admin
        'show_in_menu' => true,
        'capability_type' => 'post',
        'hierarchical' => false,
        'supports' => array('title'),
        'show_in_rest' => true, // Για REST API υποστήριξη
        'rest_base' => 'todos'
    );
    
    register_post_type('lefos_todo', $args);
}
add_action('init', 'lefos_todo_register_post_type');

/**
 * AJAX Handler για προσθήκη νέου todo
 */
function lefos_todo_add_task() {
    // Έλεγχος security nonce
    if (!wp_verify_nonce($_POST['nonce'], 'lefos_todo_nonce')) {
        wp_die('Security check failed!');
    }
    
    $title = sanitize_text_field($_POST['title']);
    $category = sanitize_text_field($_POST['category']);
    $priority = sanitize_text_field($_POST['priority']);
    $due_date = !empty($_POST['due_date']) ? sanitize_text_field($_POST['due_date']) : '';
    
    if (empty($title)) {
        wp_send_json_error('Task title is required!');
        return;
    }
    
    // Δημιουργία νέου todo post
    $todo_data = array(
        'post_type' => 'lefos_todo',
        'post_title' => $title,
        'post_status' => 'publish',
        'meta_input' => array(
            'todo_category' => $category,
            'todo_priority' => $priority,
            'todo_due_date' => $due_date,
            'todo_status' => 'pending',
            'todo_created' => current_time('mysql')
        )
    );
    
    $todo_id = wp_insert_post($todo_data);
    
    if ($todo_id) {
        wp_send_json_success(array(
            'id' => $todo_id,
            'title' => $title,
            'category' => $category,
            'priority' => $priority,
            'due_date' => $due_date,
            'status' => 'pending',
            'message' => 'Todo added successfully!'
        ));
    } else {
        wp_send_json_error('Failed to add todo!');
    }
}
add_action('wp_ajax_lefos_add_task', 'lefos_todo_add_task');
add_action('wp_ajax_nopriv_lefos_add_task', 'lefos_todo_add_task');

/**
 * AJAX Handler για φόρτωση todos
 */
function lefos_todo_load_tasks() {
    // Έλεγχος security nonce
    if (!wp_verify_nonce($_POST['nonce'], 'lefos_todo_nonce')) {
        wp_die('Security check failed!');
    }
    
    $todos = get_posts(array(
        'post_type' => 'lefos_todo',
        'posts_per_page' => -1,
        'orderby' => 'date',
        'order' => 'DESC'
    ));
    
    $tasks = array();
    foreach ($todos as $todo) {
        $tasks[] = array(
            'id' => $todo->ID,
            'title' => $todo->post_title,
            'category' => get_post_meta($todo->ID, 'todo_category', true),
            'priority' => get_post_meta($todo->ID, 'todo_priority', true),
            'due_date' => get_post_meta($todo->ID, 'todo_due_date', true),
            'status' => get_post_meta($todo->ID, 'todo_status', true),
            'created' => get_post_meta($todo->ID, 'todo_created', true)
        );
    }
    
    wp_send_json_success($tasks);
}
add_action('wp_ajax_lefos_load_tasks', 'lefos_todo_load_tasks');
add_action('wp_ajax_nopriv_lefos_load_tasks', 'lefos_todo_load_tasks');

/**
 * AJAX Handler για ενημέρωση status todo
 */
function lefos_todo_update_status() {
    // Έλεγχος security nonce
    if (!wp_verify_nonce($_POST['nonce'], 'lefos_todo_nonce')) {
        wp_die('Security check failed!');
    }
    
    $todo_id = intval($_POST['todo_id']);
    $new_status = sanitize_text_field($_POST['status']);
    
    if (empty($todo_id) || !in_array($new_status, array('pending', 'completed'))) {
        wp_send_json_error('Invalid data!');
        return;
    }
    
    $updated = update_post_meta($todo_id, 'todo_status', $new_status);
    
    if ($updated !== false) {
        wp_send_json_success(array(
            'message' => 'Todo status updated!',
            'new_status' => $new_status
        ));
    } else {
        wp_send_json_error('Failed to update todo status!');
    }
}
add_action('wp_ajax_lefos_update_status', 'lefos_todo_update_status');
add_action('wp_ajax_nopriv_lefos_update_status', 'lefos_todo_update_status');

/**
 * AJAX Handler για διαγραφή todo
 */
function lefos_todo_delete_task() {
    // Έλεγχος security nonce
    if (!wp_verify_nonce($_POST['nonce'], 'lefos_todo_nonce')) {
        wp_die('Security check failed!');
    }
    
    $todo_id = intval($_POST['todo_id']);
    
    if (empty($todo_id)) {
        wp_send_json_error('Invalid todo ID!');
        return;
    }
    
    $deleted = wp_delete_post($todo_id, true);
    
    if ($deleted) {
        wp_send_json_success(array(
            'message' => 'Todo deleted successfully!'
        ));
    } else {
        wp_send_json_error('Failed to delete todo!');
    }
}
add_action('wp_ajax_lefos_delete_task', 'lefos_todo_delete_task');
add_action('wp_ajax_nopriv_lefos_delete_task', 'lefos_todo_delete_task');

/**
 * AJAX Handler για ενημέρωση τίτλου todo
 */
function lefos_todo_update_task_title() {
    // Έλεγχος security nonce
    if (!wp_verify_nonce($_POST['nonce'], 'lefos_todo_nonce')) {
        wp_die('Security check failed!');
    }
    
    $todo_id = intval($_POST['todo_id']);
    $new_title = sanitize_text_field($_POST['new_title']);
    
    // Validation
    if (empty($todo_id)) {
        wp_send_json_error('Invalid todo ID!');
        return;
    }
    
    if (empty($new_title)) {
        wp_send_json_error('Task title cannot be empty!');
        return;
    }
    
    // Ενημερώνουμε τον τίτλο του post
    $updated = wp_update_post(array(
        'ID' => $todo_id,
        'post_title' => $new_title
    ));
    
    if ($updated && !is_wp_error($updated)) {
        wp_send_json_success(array(
            'message' => 'Task title updated successfully!',
            'new_title' => $new_title
        ));
    } else {
        wp_send_json_error('Failed to update task title!');
    }
}
add_action('wp_ajax_lefos_update_task_title', 'lefos_todo_update_task_title');
add_action('wp_ajax_nopriv_lefos_update_task_title', 'lefos_todo_update_task_title');
?>
