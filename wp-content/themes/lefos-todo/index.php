<?php
/**
 * Main Template File
 * Αυτό είναι το βασικό template μου
 */

get_header(); ?>

<div id="todo-app" class="todo-container">
    <header class="todo-header">
        <h1 class="todo-title">📝 Lefos Todo</h1>
        <p class="todo-subtitle">Organize your tasks efficiently</p>
    </header>

    <!-- Add New Task Form -->
    <section class="add-task-section">
        <form id="add-task-form" class="task-form">
            <div class="form-row">
                <input 
                    type="text" 
                    id="task-title" 
                    name="task_title" 
                    placeholder="What needs to be done?" 
                    required
                    class="task-input"
                >
                <select id="task-category" name="task_category" class="task-select">
                    <option value="general">📋 General</option>
                    <option value="work">💼 Work</option>
                    <option value="personal">👤 Personal</option>
                    <option value="shopping">🛒 Shopping</option>
                </select>
                <select id="task-priority" name="task_priority" class="task-select">
                    <option value="medium">🟡 Medium</option>
                    <option value="high">🔴 High</option>
                    <option value="low">🟢 Low</option>
                </select>
                <input 
                    type="date" 
                    id="task-due-date" 
                    name="task_due_date" 
                    class="task-input date-input"
                    title="Due Date (Optional)"
                >
                <button type="submit" class="btn btn-primary">Add Task</button>
            </div>
        </form>
    </section>

    <!-- Search & Filters Section -->
    <section class="search-filters-section">
        <!-- Search Bar -->
        <div class="search-container">
            <input 
                type="text" 
                id="search-tasks" 
                placeholder="🔍 Search tasks..." 
                class="search-input"
            >
            <button id="clear-search" class="clear-search-btn" title="Clear search">×</button>
        </div>

        <!-- Advanced Filters -->
        <div class="advanced-filters">
            <select id="filter-priority" class="filter-select">
                <option value="">All Priorities</option>
                <option value="high">🔴 High Priority</option>
                <option value="medium">🟡 Medium Priority</option>
                <option value="low">🟢 Low Priority</option>
            </select>
            
            <select id="filter-category" class="filter-select">
                <option value="">All Categories</option>
                <option value="general">📋 General</option>
                <option value="work">💼 Work</option>
                <option value="personal">👤 Personal</option>
                <option value="shopping">🛒 Shopping</option>
            </select>
            
            <select id="filter-due-date" class="filter-select">
                <option value="">All Due Dates</option>
                <option value="overdue">🚨 Overdue</option>
                <option value="today">⚡ Today</option>
                <option value="tomorrow">⏰ Tomorrow</option>
                <option value="future">📅 Future</option>
                <option value="no-date">📝 No Due Date</option>
            </select>
            
            <button id="clear-filters" class="clear-filters-btn">Clear All Filters</button>
        </div>

        <!-- Results Counter -->
        <div class="results-counter">
            <span id="results-count">Loading...</span>
        </div>
    </section>

    <!-- Filter Tabs -->
    <nav class="filter-tabs">
        <button class="filter-btn active" data-filter="all">All Tasks</button>
        <button class="filter-btn" data-filter="pending">⏳ Pending</button>
        <button class="filter-btn" data-filter="completed">✅ Completed</button>
    </nav>

    <!-- Tasks List -->
    <section class="tasks-section">
        <div id="tasks-container" class="tasks-list">
            <!-- Tasks will be loaded here dynamically -->
            <div class="loading">Loading tasks...</div>
        </div>
    </section>

    <!-- Progress Stats -->
    <footer class="todo-stats">
        <div class="stats-container">
            <div class="stat-item">
                <span class="stat-number" id="total-tasks">0</span>
                <span class="stat-label">Total Tasks</span>
            </div>
            <div class="stat-item">
                <span class="stat-number" id="completed-tasks">0</span>
                <span class="stat-label">Completed</span>
            </div>
            <div class="stat-item">
                <span class="stat-number" id="pending-tasks">0</span>
                <span class="stat-label">Pending</span>
            </div>
        </div>
        <div class="progress-bar">
            <div class="progress-fill" id="progress-fill" style="width: 0%"></div>
        </div>
    </footer>
</div>

<?php get_footer(); ?>
