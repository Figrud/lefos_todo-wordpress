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
                    <option value="health">🏥 Health</option>
                </select>
                <button type="button" id="manage-categories-btn" class="btn btn-secondary" title="Manage Categories">
                    ⚙️
                </button>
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

        <!-- Task Templates -->
        <div class="task-templates">
            <h4>📋 Quick Templates:</h4>
            <div class="templates-container">
                <button class="template-btn" data-template='{"title":"Check emails","category":"work","priority":"medium"}'>
                    📧 Check Emails
                </button>
                <button class="template-btn" data-template='{"title":"Weekly grocery shopping","category":"shopping","priority":"low"}'>
                    🛒 Grocery Shopping
                </button>
                <button class="template-btn" data-template='{"title":"Morning workout","category":"personal","priority":"high"}'>
                    🏃‍♂️ Workout
                </button>
                <button class="template-btn" data-template='{"title":"Review daily goals","category":"personal","priority":"medium"}'>
                    🎯 Daily Review
                </button>
                <button class="template-btn" data-template='{"title":"Team meeting preparation","category":"work","priority":"high"}'>
                    👥 Meeting Prep
                </button>
            </div>
        </div>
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

    <!-- Bulk Actions Toolbar -->
    <section id="bulk-actions-toolbar" class="bulk-actions-toolbar" style="display: none;">
        <div class="bulk-actions-left">
            <label class="bulk-select-all">
                <input type="checkbox" id="select-all-tasks">
                <span class="checkmark"></span>
                Select All
            </label>
            <span class="selected-count" id="selected-count">0 selected</span>
        </div>
        <div class="bulk-actions-right">
            <button id="bulk-complete" class="bulk-btn bulk-btn-success">
                ✅ Complete Selected
            </button>
            <button id="bulk-delete" class="bulk-btn bulk-btn-danger">
                🗑️ Delete Selected
            </button>
            <select id="bulk-priority" class="bulk-select">
                <option value="">Change Priority</option>
                <option value="high">🔴 High</option>
                <option value="medium">🟡 Medium</option>
                <option value="low">🟢 Low</option>
            </select>
            <button id="bulk-cancel" class="bulk-btn bulk-btn-secondary">
                ❌ Cancel
            </button>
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

    <!-- Category Management Modal -->
    <div id="category-modal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <h3>🏷️ Manage Categories</h3>
                <button type="button" class="modal-close" id="close-category-modal">&times;</button>
            </div>
            <div class="modal-body">
                <!-- Add New Category -->
                <div class="add-category-form">
                    <h4>Add New Category</h4>
                    <div class="form-row">
                        <input type="text" id="new-category-name" placeholder="Category name" class="modal-input">
                        <select id="new-category-icon" class="modal-select">
                            <option value="📋">📋 General</option>
                            <option value="💼">💼 Work</option>
                            <option value="👤">👤 Personal</option>
                            <option value="🛒">🛒 Shopping</option>
                            <option value="🏥">🏥 Health</option>
                            <option value="🎯">🎯 Goals</option>
                            <option value="📚">📚 Learning</option>
                            <option value="💡">💡 Ideas</option>
                            <option value="🔧">🔧 Maintenance</option>
                            <option value="🎨">🎨 Creative</option>
                        </select>
                        <input type="color" id="new-category-color" value="#4CAF50" class="color-picker">
                        <button type="button" id="add-category-btn" class="btn btn-primary">Add</button>
                    </div>
                </div>
                
                <!-- Existing Categories List -->
                <div class="categories-list">
                    <h4>Existing Categories</h4>
                    <div id="categories-container">
                        <!-- Categories will be loaded here -->
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<?php get_footer(); ?>
