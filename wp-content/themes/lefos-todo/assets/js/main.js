/**
 * LEFOS TODO - MAIN JAVASCRIPT
 * 
 * ΤΟ jS ΤΗΕΜΕ μου
 */

// Περιμένουμε να φορτώσει πλήρως η σελίδα
document.addEventListener('DOMContentLoaded', function() {
    
    // Αρχικοποίηση του Todo App
    initTodoApp();
});

/**
 * Κύρια function αρχικοποίησης
 */
function initTodoApp() {
    console.log('🚀 Lefos Todo App initialized!');
    
    // Αρχικοποίηση event listeners
    setupEventListeners();
    
    // Initialize categories
    initializeCategories();
    
    // Φόρτωση tasks (για τώρα θα δείξουμε dummy data)
    loadInitialTasks();
    
    // Ενημέρωση στατιστικών
    updateStats();
}

/**
 * Initialize categories on page load
 */
function initializeCategories() {
    // Make sure default categories exist
    const categories = getStoredCategories();
    localStorage.setItem('lefos_categories', JSON.stringify(categories));
    
    // Update category dropdowns
    updateCategorySelects();
}

/**
 * Εδώ ορίζουμε όλα τα events (κλικ, submit κ.λπ.)
 */
function setupEventListeners() {
    
    // Add Task Form Submit
    const addTaskForm = document.getElementById('add-task-form');
    if (addTaskForm) {
        addTaskForm.addEventListener('submit', handleAddTask);
    }
    
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', handleFilterClick);
    });
    
    // Search & Filter Event Listeners
    setupSearchAndFilters();
    
    // Category Management Event Listeners
    setupCategoryManagement();
    
    // Bulk Actions Event Listeners
    setupBulkActions();
    
    // Task Templates Event Listeners
    setupTaskTemplates();
    
    // Keyboard Shortcuts Event Listeners
    setupKeyboardShortcuts();
}

/**
 * Setup Category Management functionality
 */
function setupCategoryManagement() {
    const manageCategoriesBtn = document.getElementById('manage-categories-btn');
    const categoryModal = document.getElementById('category-modal');
    const closeCategoryModal = document.getElementById('close-category-modal');
    const addCategoryBtn = document.getElementById('add-category-btn');
    
    // Open Category Management Modal
    if (manageCategoriesBtn) {
        manageCategoriesBtn.addEventListener('click', function() {
            openCategoryModal();
        });
    }
    
    // Close Modal Events
    if (closeCategoryModal) {
        closeCategoryModal.addEventListener('click', function() {
            closeCategoryModal();
        });
    }
    
    // Close modal when clicking outside
    if (categoryModal) {
        categoryModal.addEventListener('click', function(e) {
            if (e.target === categoryModal) {
                closeCategoryModal();
            }
        });
    }
    
    // Add New Category
    if (addCategoryBtn) {
        addCategoryBtn.addEventListener('click', handleAddCategory);
    }
    
    // Enter key in category name input
    const categoryNameInput = document.getElementById('new-category-name');
    if (categoryNameInput) {
        categoryNameInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                handleAddCategory();
            }
        });
    }
}

/**
 * Open Category Management Modal
 */
function openCategoryModal() {
    const modal = document.getElementById('category-modal');
    if (modal) {
        modal.classList.add('show');
        loadExistingCategories();
    }
}

/**
 * Close Category Management Modal
 */
function closeCategoryModal() {
    const modal = document.getElementById('category-modal');
    if (modal) {
        modal.classList.remove('show');
    }
}

/**
 * Handle Add New Category
 */
function handleAddCategory() {
    const nameInput = document.getElementById('new-category-name');
    const iconSelect = document.getElementById('new-category-icon');
    const colorInput = document.getElementById('new-category-color');
    
    const categoryName = nameInput.value.trim();
    const categoryIcon = iconSelect.value;
    const categoryColor = colorInput.value;
    
    if (categoryName === '') {
        showNotification('Please enter a category name!', 'error');
        return;
    }
    
    // Έλεγχος αν υπάρχει ήδη
    if (categoryExists(categoryName)) {
        showNotification('Category already exists!', 'error');
        return;
    }
    
    const categoryData = {
        name: categoryName,
        icon: categoryIcon,
        color: categoryColor,
        slug: categoryName.toLowerCase().replace(/\s+/g, '-')
    };
    
    // Αποθήκευση στο localStorage (για τώρα)
    saveCategory(categoryData);
    
    // Clear form
    nameInput.value = '';
    iconSelect.value = '📋';
    colorInput.value = '#4CAF50';
    
    // Reload categories
    loadExistingCategories();
    updateCategorySelects();
    
    showNotification('Category added successfully!', 'success');
}

/**
 * Check if category exists
 */
function categoryExists(categoryName) {
    const categories = getStoredCategories();
    return categories.some(cat => cat.name.toLowerCase() === categoryName.toLowerCase());
}

/**
 * Save category to localStorage
 */
function saveCategory(categoryData) {
    let categories = getStoredCategories();
    categories.push(categoryData);
    localStorage.setItem('lefos_categories', JSON.stringify(categories));
}

/**
 * Get stored categories
 */
function getStoredCategories() {
    const stored = localStorage.getItem('lefos_categories');
    return stored ? JSON.parse(stored) : getDefaultCategories();
}

/**
 * Get default categories
 */
function getDefaultCategories() {
    return [
        { name: 'General', icon: '📋', color: '#4CAF50', slug: 'general' },
        { name: 'Work', icon: '💼', color: '#2196F3', slug: 'work' },
        { name: 'Personal', icon: '👤', color: '#FF9800', slug: 'personal' },
        { name: 'Shopping', icon: '🛒', color: '#9C27B0', slug: 'shopping' },
        { name: 'Health', icon: '🏥', color: '#F44336', slug: 'health' }
    ];
}

/**
 * Load existing categories in modal
 */
function loadExistingCategories() {
    const container = document.getElementById('categories-container');
    if (!container) return;
    
    const categories = getStoredCategories();
    
    container.innerHTML = '';
    
    categories.forEach(category => {
        const categoryElement = createCategoryElement(category);
        container.appendChild(categoryElement);
    });
}

/**
 * Create category element
 */
function createCategoryElement(category) {
    const element = document.createElement('div');
    element.className = 'category-item';
    element.innerHTML = `
        <div class="category-info">
            <div class="category-icon" style="background-color: ${category.color}20; color: ${category.color}">
                ${category.icon}
            </div>
            <div class="category-details">
                <div class="category-name">${category.name}</div>
                <div class="category-count">${getTaskCountForCategory(category.slug)} tasks</div>
            </div>
        </div>
        <div class="category-actions">
            ${!isDefaultCategory(category.slug) ? `
                <button class="category-delete" onclick="deleteCategory('${category.slug}')">
                    🗑️ Delete
                </button>
            ` : '<span class="text-muted">Default</span>'}
        </div>
    `;
    return element;
}

/**
 * Check if category is default (can't be deleted)
 */
function isDefaultCategory(slug) {
    const defaultSlugs = ['general', 'work', 'personal', 'shopping', 'health'];
    return defaultSlugs.includes(slug);
}

/**
 * Get task count for category
 */
function getTaskCountForCategory(categorySlug) {
    const tasks = document.querySelectorAll(`[data-category="${categorySlug}"]`);
    return tasks.length;
}

/**
 * Delete category
 */
function deleteCategory(categorySlug) {
    if (isDefaultCategory(categorySlug)) {
        showNotification('Cannot delete default categories!', 'error');
        return;
    }
    
    if (confirm('Are you sure you want to delete this category?')) {
        let categories = getStoredCategories();
        categories = categories.filter(cat => cat.slug !== categorySlug);
        localStorage.setItem('lefos_categories', JSON.stringify(categories));
        
        // Reload categories
        loadExistingCategories();
        updateCategorySelects();
        
        showNotification('Category deleted successfully!', 'success');
    }
}

/**
 * Update category select dropdowns
 */
function updateCategorySelects() {
    const selects = document.querySelectorAll('#task-category, #filter-category');
    const categories = getStoredCategories();
    
    selects.forEach(select => {
        const currentValue = select.value;
        select.innerHTML = '';
        
        categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category.slug;
            option.textContent = `${category.icon} ${category.name}`;
            select.appendChild(option);
        });
        
        // Restore selected value if it still exists
        if (currentValue && categories.find(cat => cat.slug === currentValue)) {
            select.value = currentValue;
        }
    });
}

/**
 * Setup Search & Filter functionality
 */
function setupSearchAndFilters() {
    const searchInput = document.getElementById('search-tasks');
    const clearSearchBtn = document.getElementById('clear-search');
    const filterPriority = document.getElementById('filter-priority');
    const filterCategory = document.getElementById('filter-category');
    const filterDueDate = document.getElementById('filter-due-date');
    const clearFiltersBtn = document.getElementById('clear-all-filters');
    
    // Search Input - με debounce για performance
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                applyFiltersAndSearch();
            }, 300); // 300ms delay για καλύτερη performance
        });
    }
    
    // Clear Search Button
    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', function() {
            if (searchInput) {
                searchInput.value = '';
                applyFiltersAndSearch();
            }
        });
    }
    
    // Filter Dropdowns
    [filterPriority, filterCategory, filterDueDate].forEach(filter => {
        if (filter) {
            filter.addEventListener('change', applyFiltersAndSearch);
        }
    });
    
    // Clear All Filters Button
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', function() {
            // Clear search
            if (searchInput) searchInput.value = '';
            
            // Reset all filters
            if (filterPriority) filterPriority.value = '';
            if (filterCategory) filterCategory.value = '';
            if (filterDueDate) filterDueDate.value = '';
            
            // Apply cleared filters
            applyFiltersAndSearch();
        });
    }
}

/**
 * Χειρισμός προσθήκης νέου task
 */
function handleAddTask(e) {
    e.preventDefault(); // Σταματάμε το default submit
    
    const titleInput = document.getElementById('task-title');
    const categorySelect = document.getElementById('task-category');
    const prioritySelect = document.getElementById('task-priority');
    const dueDateInput = document.getElementById('task-due-date');
    
    const taskData = {
        title: titleInput.value.trim(),
        category: categorySelect.value,
        priority: prioritySelect.value,
        dueDate: dueDateInput.value,
        status: 'pending'
    };
    
    if (taskData.title === '') {
        alert('Please enter a task title!');
        return;
    }
    
    // Στέλνουμε το task στη βάση δεδομένων μέσω AJAX
    saveTaskToDatabase(taskData, titleInput, categorySelect, prioritySelect, dueDateInput);
}

/**
 * Αποθήκευση task στη βάση δεδομένων
 */
function saveTaskToDatabase(taskData, titleInput, categorySelect, prioritySelect, dueDateInput) {
    // Δείχνουμε loading
    const submitBtn = document.querySelector('#add-task-form button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Adding...';
    submitBtn.disabled = true;
    
    // AJAX request στο WordPress
    jQuery.ajax({
        url: lefos_ajax.ajax_url,
        type: 'POST',
        data: {
            action: 'lefos_add_task',
            title: taskData.title,
            category: taskData.category,
            priority: taskData.priority,
            due_date: taskData.dueDate,
            nonce: lefos_ajax.nonce
        },
        success: function(response) {
            if (response.success) {
                // Προσθέτουμε το task στη λίστα
                const newTaskData = {
                    id: response.data.id,
                    title: response.data.title,
                    category: response.data.category,
                    priority: response.data.priority,
                    dueDate: response.data.due_date,
                    status: response.data.status
                };
                
                addTaskToList(newTaskData);
                
                // Καθαρίζουμε τη φόρμα
                titleInput.value = '';
                categorySelect.value = 'general';
                prioritySelect.value = 'medium';
                dueDateInput.value = '';
                
                // Ενημερώνουμε τα στατιστικά
                updateStats();
                
                // Επιτυχία message
                showNotification('Task added successfully!', 'success');
            } else {
                showNotification('Error: ' + response.data, 'error');
            }
        },
        error: function() {
            showNotification('Connection error!', 'error');
        },
        complete: function() {
            // Επαναφέρουμε το button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
}

/**
 * Χειρισμός κλικ στα filter buttons
 */
function handleFilterClick(e) {
    const filterBtn = e.target;
    const filterType = filterBtn.dataset.filter;
    
    // Αφαιρούμε active class από όλα τα buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Προσθέτουμε active class στο button που πατήθηκε
    filterBtn.classList.add('active');
    
    // Φιλτράρουμε τα tasks
    filterTasks(filterType);
}

/**
 * Προσθήκη task στη λίστα (DOM manipulation)
 */
function addTaskToList(taskData) {
    const tasksContainer = document.getElementById('tasks-container');
    
    // Δημιουργία HTML για το task
    const taskElement = createTaskElement(taskData);
    
    // Αν υπάρχει loading message, το αφαιρούμε
    const loading = tasksContainer.querySelector('.loading');
    if (loading) {
        loading.remove();
    }
    
    // Προσθέτουμε το νέο task στην αρχή της λίστας
    tasksContainer.insertAdjacentHTML('afterbegin', taskElement);
    
    // Προσθέτουμε animation
    const newTask = tasksContainer.querySelector('.task-item:first-child');
    newTask.classList.add('fade-in');
}

/**
 * Δημιουργία HTML για ένα task
 */
function createTaskElement(task) {
    const categoryIcons = {
        'general': '📋',
        'work': '💼', 
        'personal': '👤',
        'shopping': '🛒'
    };
    
    const priorityIcons = {
        'high': '🔴',
        'medium': '🟡',
        'low': '🟢'
    };
    
    const statusClass = task.status === 'completed' ? 'completed' : 'pending';
    const checkedAttribute = task.status === 'completed' ? 'checked' : '';
    
    // Fallback για priority αν δεν υπάρχει
    const taskPriority = task.priority || 'medium';
    
    // Due date processing
    let dueDateHtml = '';
    let dueDateClass = '';
    
    if (task.dueDate && task.dueDate !== '') {
        const dueDate = new Date(task.dueDate);
        const today = new Date();
        const tomorrow = new Date();
        tomorrow.setDate(today.getDate() + 1);
        
        // Normalize dates to ignore time
        today.setHours(0, 0, 0, 0);
        tomorrow.setHours(0, 0, 0, 0);
        dueDate.setHours(0, 0, 0, 0);
        
        let dueDateText = '';
        let dueDateIcon = '📅';
        
        if (dueDate.getTime() < today.getTime()) {
            // Overdue
            dueDateText = 'Overdue';
            dueDateIcon = '🚨';
            dueDateClass = 'overdue';
        } else if (dueDate.getTime() === today.getTime()) {
            // Today
            dueDateText = 'Today';
            dueDateIcon = '⚡';
            dueDateClass = 'today';
        } else if (dueDate.getTime() === tomorrow.getTime()) {
            // Tomorrow
            dueDateText = 'Tomorrow';
            dueDateIcon = '⏰';
            dueDateClass = 'tomorrow';
        } else {
            // Future date
            dueDateText = dueDate.toLocaleDateString();
            dueDateIcon = '📅';
            dueDateClass = 'future';
        }
        
        dueDateHtml = `<span class="task-due-date ${dueDateClass}">${dueDateIcon} ${dueDateText}</span>`;
    }
    
    return `
        <div class="task-item ${statusClass} ${dueDateClass}" data-id="${task.id}" data-status="${task.status}" data-category="${task.category}" data-priority="${taskPriority}" data-due-date="${task.dueDate || ''}">
            <div class="task-content">
                <label class="task-checkbox">
                    <input type="checkbox" ${checkedAttribute} onchange="toggleTaskStatus(this)">
                    <span class="checkmark"></span>
                </label>
                <div class="task-details">
                    <span class="task-title">${task.title}</span>
                    <div class="task-meta">
                        <span class="task-category">${categoryIcons[task.category]} ${task.category}</span>
                        <span class="task-priority">${priorityIcons[taskPriority]} ${taskPriority}</span>
                        ${dueDateHtml}
                    </div>
                </div>
            </div>
            <div class="task-actions">
                <button class="btn-edit" onclick="editTask(this)" title="Edit">✏️</button>
                <button class="btn-delete" onclick="deleteTask(this)" title="Delete">🗑️</button>
            </div>
        </div>
    `;
}

/**
 * Φόρτωση αρχικών tasks από τη βάση δεδομένων
 */
function loadInitialTasks() {
    const tasksContainer = document.getElementById('tasks-container');
    tasksContainer.innerHTML = '<div class="loading">Loading tasks...</div>';
    
    // AJAX request για φόρτωση tasks από τη βάση
    jQuery.ajax({
        url: lefos_ajax.ajax_url,
        type: 'POST',
        data: {
            action: 'lefos_load_tasks',
            nonce: lefos_ajax.nonce
        },
        success: function(response) {
            tasksContainer.innerHTML = ''; // Καθαρίζουμε το loading
            
            if (response.success && response.data.length > 0) {
                response.data.forEach(task => {
                    addTaskToList(task);
                });
            } else {
                tasksContainer.innerHTML = `
                    <div class="empty-state">
                        <p>📝 No tasks yet! Add your first task above.</p>
                    </div>
                `;
            }
            
            updateStats();
        },
        error: function() {
            tasksContainer.innerHTML = `
                <div class="error-state">
                    <p>❌ Error loading tasks. Please refresh the page.</p>
                </div>
            `;
        }
    });
}

/**
 * Toggle task status (completed/pending)
 */
function toggleTaskStatus(checkbox) {
    const taskItem = checkbox.closest('.task-item');
    const taskId = taskItem.dataset.id;
    const isCompleted = checkbox.checked;
    const newStatus = isCompleted ? 'completed' : 'pending';
    
    // Ενημερώνουμε τη βάση δεδομένων
    jQuery.ajax({
        url: lefos_ajax.ajax_url,
        type: 'POST',
        data: {
            action: 'lefos_update_status',
            todo_id: taskId,
            status: newStatus,
            nonce: lefos_ajax.nonce
        },
        success: function(response) {
            if (response.success) {
                // Ενημερώνουμε το UI
                if (isCompleted) {
                    taskItem.classList.add('completed');
                    taskItem.classList.remove('pending');
                    taskItem.dataset.status = 'completed';
                } else {
                    taskItem.classList.add('pending');
                    taskItem.classList.remove('completed');
                    taskItem.dataset.status = 'pending';
                }
                
                updateStats();
                showNotification('Task updated!', 'success');
            } else {
                // Αν υπήρξε σφάλμα, επαναφέρουμε το checkbox
                checkbox.checked = !isCompleted;
                showNotification('Error updating task!', 'error');
            }
        },
        error: function() {
            // Αν υπήρξε σφάλμα, επαναφέρουμε το checkbox
            checkbox.checked = !isCompleted;
            showNotification('Connection error!', 'error');
        }
    });
}

/**
 * Φιλτράρισμα tasks
 */
function filterTasks(filterType) {
    const tasks = document.querySelectorAll('.task-item');
    
    tasks.forEach(task => {
        const taskStatus = task.dataset.status;
        let shouldShow = true;
        
        switch(filterType) {
            case 'completed':
                shouldShow = taskStatus === 'completed';
                break;
            case 'pending':
                shouldShow = taskStatus === 'pending';
                break;
            case 'all':
            default:
                shouldShow = true;
                break;
        }
        
        if (shouldShow) {
            task.style.display = 'flex';
        } else {
            task.style.display = 'none';
        }
    });
}

/**
 * Ενημέρωση στατιστικών
 */
function updateStats() {
    const allTasks = document.querySelectorAll('.task-item');
    const completedTasks = document.querySelectorAll('.task-item.completed');
    const pendingTasks = document.querySelectorAll('.task-item.pending');
    
    const totalCount = allTasks.length;
    const completedCount = completedTasks.length;
    const pendingCount = pendingTasks.length;
    
    // Ενημέρωση αριθμών
    document.getElementById('total-tasks').textContent = totalCount;
    document.getElementById('completed-tasks').textContent = completedCount;
    document.getElementById('pending-tasks').textContent = pendingCount;
    
    // Ενημέρωση progress bar
    const progressPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;
    document.getElementById('progress-fill').style.width = progressPercentage + '%';
}

/**
 * Edit task - Inline editing functionality
 * Μετατρέπει το task title σε input field για επεξεργασία
 */
function editTask(button) {
    const taskItem = button.closest('.task-item');
    const titleElement = taskItem.querySelector('.task-title');
    const currentTitle = titleElement.textContent;
    
    // Αν είναι ήδη σε edit mode, μην κάνεις τίποτα
    if (titleElement.querySelector('input')) {
        return;
    }
    
    // Δημιουργούμε input field
    const inputField = document.createElement('input');
    inputField.type = 'text';
    inputField.value = currentTitle;
    inputField.className = 'edit-input';
    
    // Αντικαθιστούμε το text με το input
    titleElement.innerHTML = '';
    titleElement.appendChild(inputField);
    
    // Focus στο input και επιλογή όλου του text
    inputField.focus();
    inputField.select();
    
    // Event listeners για save/cancel
    inputField.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            saveTaskEdit(taskItem, inputField, currentTitle);
        } else if (e.key === 'Escape') {
            cancelTaskEdit(titleElement, currentTitle);
        }
    });
    
    // Αν κάνει κλικ εκτός input, save αυτόματα
    inputField.addEventListener('blur', function() {
        if (inputField.value.trim() !== '') {
            saveTaskEdit(taskItem, inputField, currentTitle);
        } else {
            cancelTaskEdit(titleElement, currentTitle);
        }
    });
    
    // Αλλάζουμε το edit button σε save button
    button.innerHTML = '💾';
    button.title = 'Save';
    button.onclick = function() {
        saveTaskEdit(taskItem, inputField, currentTitle);
    };
}

/**
 * Αποθηκεύει τις αλλαγές του task edit
 */
function saveTaskEdit(taskItem, inputField, originalTitle) {
    const newTitle = inputField.value.trim();
    const taskId = taskItem.dataset.id;
    
    // Αν δεν άλλαξε τίποτα, cancel
    if (newTitle === originalTitle || newTitle === '') {
        cancelTaskEdit(inputField.parentElement, originalTitle);
        return;
    }
    
    // Δείχνουμε loading
    inputField.disabled = true;
    inputField.style.opacity = '0.5';
    
    // AJAX request για update στη βάση δεδομένων
    jQuery.ajax({
        url: lefos_ajax.ajax_url,
        type: 'POST',
        data: {
            action: 'lefos_update_task_title',
            todo_id: taskId,
            new_title: newTitle,
            nonce: lefos_ajax.nonce
        },
        success: function(response) {
            if (response.success) {
                // Επιτυχής ενημέρωση - επαναφέρουμε το UI
                const titleElement = inputField.parentElement;
                titleElement.textContent = newTitle;
                
                // Επαναφέρουμε το edit button
                resetEditButton(taskItem);
                
                // Notification επιτυχίας
                showNotification('Task updated successfully!', 'success');
            } else {
                // Σφάλμα - επαναφέρουμε το αρχικό title
                showNotification('Error updating task: ' + response.data, 'error');
                cancelTaskEdit(inputField.parentElement, originalTitle);
            }
        },
        error: function() {
            // Connection error - επαναφέρουμε το αρχικό title
            showNotification('Connection error!', 'error');
            cancelTaskEdit(inputField.parentElement, originalTitle);
        }
    });
}

/**
 * Ακυρώνει το task edit και επαναφέρει το αρχικό text
 */
function cancelTaskEdit(titleElement, originalTitle) {
    titleElement.textContent = originalTitle;
    
    // Βρίσκουμε το task item και επαναφέρουμε το edit button
    const taskItem = titleElement.closest('.task-item');
    resetEditButton(taskItem);
}

/**
 * Επαναφέρει το edit button στην αρχική του κατάσταση
 */
function resetEditButton(taskItem) {
    const editButton = taskItem.querySelector('.btn-edit');
    editButton.innerHTML = '✏️';
    editButton.title = 'Edit';
    editButton.onclick = function() {
        editTask(this);
    };
}

/**
 * Delete task
 */
function deleteTask(button) {
    if (confirm('Are you sure you want to delete this task?')) {
        const taskItem = button.closest('.task-item');
        const taskId = taskItem.dataset.id;
        
        // Ενημερώνουμε τη βάση δεδομένων
        jQuery.ajax({
            url: lefos_ajax.ajax_url,
            type: 'POST',
            data: {
                action: 'lefos_delete_task',
                todo_id: taskId,
                nonce: lefos_ajax.nonce
            },
            success: function(response) {
                if (response.success) {
                    taskItem.remove();
                    updateStats();
                    showNotification('Task deleted!', 'success');
                } else {
                    showNotification('Error deleting task!', 'error');
                }
            },
            error: function() {
                showNotification('Connection error!', 'error');
            }
        });
    }
}

/**
 * Apply combined search and filters
 */
function applyFiltersAndSearch() {
    const searchQuery = document.getElementById('search-tasks')?.value.toLowerCase() || '';
    const priorityFilter = document.getElementById('filter-priority')?.value || '';
    const categoryFilter = document.getElementById('filter-category')?.value || '';
    const dueDateFilter = document.getElementById('filter-due-date')?.value || '';
    
    const allTasks = document.querySelectorAll('.task-item');
    let visibleCount = 0;
    
    allTasks.forEach(task => {
        let showTask = true;
        
        // Search Filter
        if (searchQuery) {
            const title = task.querySelector('.task-title')?.textContent.toLowerCase() || '';
            const category = task.dataset.category?.toLowerCase() || '';
            
            // Clear previous highlights
            clearHighlights(task);
            
            if (title.includes(searchQuery) || category.includes(searchQuery)) {
                // Highlight matching text
                highlightText(task, searchQuery);
            } else {
                showTask = false;
            }
        } else {
            // Clear highlights if no search
            clearHighlights(task);
        }
        
        // Priority Filter
        if (priorityFilter && task.dataset.priority !== priorityFilter) {
            showTask = false;
        }
        
        // Category Filter
        if (categoryFilter && task.dataset.category !== categoryFilter) {
            showTask = false;
        }
        
        // Due Date Filter
        if (dueDateFilter) {
            const taskDueDate = task.dataset.dueDate;
            const today = new Date().toISOString().split('T')[0];
            
            switch(dueDateFilter) {
                case 'today':
                    if (taskDueDate !== today) showTask = false;
                    break;
                case 'overdue':
                    if (!taskDueDate || taskDueDate >= today) showTask = false;
                    break;
                case 'upcoming':
                    if (!taskDueDate || taskDueDate <= today) showTask = false;
                    break;
                case 'no-date':
                    if (taskDueDate) showTask = false;
                    break;
            }
        }
        
        // Show/Hide task
        if (showTask) {
            task.style.display = 'flex';
            visibleCount++;
        } else {
            task.style.display = 'none';
        }
    });
    
    // Update results counter
    updateResultsCounter(visibleCount, allTasks.length);
    
    // Show empty state if no results
    showEmptyStateIfNeeded(visibleCount);
}

/**
 * Highlight search terms in task
 */
function highlightText(taskElement, searchQuery) {
    const titleElement = taskElement.querySelector('.task-title');
    if (!titleElement) return;
    
    const originalText = titleElement.textContent;
    const regex = new RegExp(`(${searchQuery})`, 'gi');
    const highlightedText = originalText.replace(regex, '<span class="highlight">$1</span>');
    
    titleElement.innerHTML = highlightedText;
}

/**
 * Clear search highlights
 */
function clearHighlights(taskElement) {
    const titleElement = taskElement.querySelector('.task-title');
    if (!titleElement) return;
    
    // Remove highlight spans and keep text content
    const highlightedSpans = titleElement.querySelectorAll('.highlight');
    highlightedSpans.forEach(span => {
        span.outerHTML = span.textContent;
    });
}

/**
 * Update results counter
 */
function updateResultsCounter(visibleCount, totalCount) {
    const counterElement = document.getElementById('results-count');
    if (!counterElement) return;
    
    if (visibleCount === totalCount) {
        counterElement.textContent = `Showing all ${totalCount} tasks`;
    } else {
        counterElement.textContent = `Showing ${visibleCount} of ${totalCount} tasks`;
    }
}

/**
 * Show empty state when no results
 */
function showEmptyStateIfNeeded(visibleCount) {
    let emptyState = document.getElementById('search-empty-state');
    
    if (visibleCount === 0) {
        if (!emptyState) {
            emptyState = document.createElement('div');
            emptyState.id = 'search-empty-state';
            emptyState.className = 'empty-state';
            emptyState.innerHTML = `
                <p>🔍 No tasks found matching your criteria</p>
                <button onclick="document.getElementById('clear-all-filters').click()" class="btn btn-primary">
                    Clear Filters
                </button>
            `;
            
            const tasksContainer = document.getElementById('tasks-list');
            if (tasksContainer) {
                tasksContainer.appendChild(emptyState);
            }
        }
        emptyState.style.display = 'block';
    } else {
        if (emptyState) {
            emptyState.style.display = 'none';
        }
    }
}

/**
 * Δείχνει notifications στον χρήστη
 */
function showNotification(message, type = 'info') {
    // Δημιουργούμε το notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">×</button>
    `;
    
    // Προσθέτουμε CSS styles αν δεν υπάρχουν
    if (!document.getElementById('notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 12px 20px;
                border-radius: 8px;
                color: white;
                font-weight: 500;
                z-index: 1000;
                animation: slideIn 0.3s ease;
                min-width: 250px;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            .notification button {
                background: none;
                border: none;
                color: white;
                font-size: 18px;
                cursor: pointer;
                margin-left: 10px;
            }
            .notification-success { background: #4CAF50; }
            .notification-error { background: #f44336; }
            .notification-info { background: #2196F3; }
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Προσθέτουμε το notification στη σελίδα
    document.body.appendChild(notification);
    
    // Αυτόματη αφαίρεση μετά από 5 δευτερόλεπτα
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

/**
 * ===== BULK ACTIONS SYSTEM =====
 */
let bulkMode = false;
let selectedTasks = new Set();

function setupBulkActions() {
    const selectAllCheckbox = document.getElementById('select-all-tasks');
    const bulkCompleteBtn = document.getElementById('bulk-complete');
    const bulkDeleteBtn = document.getElementById('bulk-delete');
    const bulkPrioritySelect = document.getElementById('bulk-priority');
    const bulkCancelBtn = document.getElementById('bulk-cancel');
    
    // Select All functionality
    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', handleSelectAll);
    }
    
    // Bulk action buttons
    if (bulkCompleteBtn) {
        bulkCompleteBtn.addEventListener('click', handleBulkComplete);
    }
    
    if (bulkDeleteBtn) {
        bulkDeleteBtn.addEventListener('click', handleBulkDelete);
    }
    
    if (bulkPrioritySelect) {
        bulkPrioritySelect.addEventListener('change', handleBulkPriorityChange);
    }
    
    if (bulkCancelBtn) {
        bulkCancelBtn.addEventListener('click', exitBulkMode);
    }
}

/**
 * Enter bulk selection mode
 */
function enterBulkMode() {
    bulkMode = true;
    selectedTasks.clear();
    
    // Add checkboxes to all tasks
    const tasks = document.querySelectorAll('.task-item');
    tasks.forEach(task => {
        if (!task.querySelector('.task-checkbox')) {
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'task-checkbox';
            checkbox.addEventListener('change', handleTaskSelection);
            task.insertBefore(checkbox, task.firstChild);
        }
    });
    
    // Add bulk-mode class to container
    const todoApp = document.getElementById('todo-app');
    if (todoApp) {
        todoApp.classList.add('bulk-mode');
    }
    
    // Show bulk toolbar
    const toolbar = document.getElementById('bulk-actions-toolbar');
    if (toolbar) {
        toolbar.style.display = 'flex';
    }
    
    updateBulkUI();
}

/**
 * Exit bulk selection mode
 */
function exitBulkMode() {
    bulkMode = false;
    selectedTasks.clear();
    
    // Remove checkboxes
    const checkboxes = document.querySelectorAll('.task-checkbox');
    checkboxes.forEach(checkbox => checkbox.remove());
    
    // Remove bulk-mode class
    const todoApp = document.getElementById('todo-app');
    if (todoApp) {
        todoApp.classList.remove('bulk-mode');
    }
    
    // Hide bulk toolbar
    const toolbar = document.getElementById('bulk-actions-toolbar');
    if (toolbar) {
        toolbar.style.display = 'none';
    }
    
    // Remove selected styling
    const tasks = document.querySelectorAll('.task-item');
    tasks.forEach(task => task.classList.remove('selected'));
}

/**
 * Handle individual task selection
 */
function handleTaskSelection(e) {
    const taskItem = e.target.closest('.task-item');
    const taskId = taskItem.dataset.id;
    
    if (e.target.checked) {
        selectedTasks.add(taskId);
        taskItem.classList.add('selected');
    } else {
        selectedTasks.delete(taskId);
        taskItem.classList.remove('selected');
    }
    
    updateBulkUI();
}

/**
 * Handle select all checkbox
 */
function handleSelectAll(e) {
    const checkboxes = document.querySelectorAll('.task-checkbox');
    
    checkboxes.forEach(checkbox => {
        checkbox.checked = e.target.checked;
        const taskItem = checkbox.closest('.task-item');
        const taskId = taskItem.dataset.id;
        
        if (e.target.checked) {
            selectedTasks.add(taskId);
            taskItem.classList.add('selected');
        } else {
            selectedTasks.delete(taskId);
            taskItem.classList.remove('selected');
        }
    });
    
    updateBulkUI();
}

/**
 * Update bulk actions UI
 */
function updateBulkUI() {
    const selectedCount = document.getElementById('selected-count');
    const selectAllCheckbox = document.getElementById('select-all-tasks');
    const taskCheckboxes = document.querySelectorAll('.task-checkbox');
    
    // Update selected count
    if (selectedCount) {
        selectedCount.textContent = `${selectedTasks.size} selected`;
    }
    
    // Update select all checkbox state
    if (selectAllCheckbox && taskCheckboxes.length > 0) {
        const checkedCount = Array.from(taskCheckboxes).filter(cb => cb.checked).length;
        selectAllCheckbox.checked = checkedCount === taskCheckboxes.length;
        selectAllCheckbox.indeterminate = checkedCount > 0 && checkedCount < taskCheckboxes.length;
    }
}

/**
 * Handle bulk complete
 */
function handleBulkComplete() {
    if (selectedTasks.size === 0) {
        showNotification('No tasks selected!', 'error');
        return;
    }
    
    if (confirm(`Complete ${selectedTasks.size} selected tasks?`)) {
        selectedTasks.forEach(taskId => {
            const taskItem = document.querySelector(`[data-id="${taskId}"]`);
            if (taskItem) {
                // Mark as completed
                taskItem.classList.add('completed');
                taskItem.dataset.status = 'completed';
                
                // Update checkbox in task (not bulk checkbox)
                const taskStatusCheckbox = taskItem.querySelector('input[type="checkbox"]:not(.task-checkbox)');
                if (taskStatusCheckbox) {
                    taskStatusCheckbox.checked = true;
                }
            }
        });
        
        showNotification(`${selectedTasks.size} tasks completed!`, 'success');
        exitBulkMode();
        updateStats();
    }
}

/**
 * Handle bulk delete
 */
function handleBulkDelete() {
    if (selectedTasks.size === 0) {
        showNotification('No tasks selected!', 'error');
        return;
    }
    
    if (confirm(`Delete ${selectedTasks.size} selected tasks? This cannot be undone.`)) {
        selectedTasks.forEach(taskId => {
            const taskItem = document.querySelector(`[data-id="${taskId}"]`);
            if (taskItem) {
                taskItem.remove();
            }
        });
        
        showNotification(`${selectedTasks.size} tasks deleted!`, 'success');
        exitBulkMode();
        updateStats();
    }
}

/**
 * Handle bulk priority change
 */
function handleBulkPriorityChange(e) {
    const newPriority = e.target.value;
    if (!newPriority || selectedTasks.size === 0) return;
    
    selectedTasks.forEach(taskId => {
        const taskItem = document.querySelector(`[data-id="${taskId}"]`);
        if (taskItem) {
            // Update priority
            taskItem.dataset.priority = newPriority;
            
            // Update priority badge
            const priorityBadge = taskItem.querySelector('.priority-badge');
            if (priorityBadge) {
                priorityBadge.className = `priority-badge priority-${newPriority}`;
                priorityBadge.textContent = newPriority.charAt(0).toUpperCase() + newPriority.slice(1);
            }
        }
    });
    
    showNotification(`Priority updated for ${selectedTasks.size} tasks!`, 'success');
    e.target.value = ''; // Reset select
}

/**
 * ===== TASK TEMPLATES SYSTEM =====
 */
function setupTaskTemplates() {
    const templateButtons = document.querySelectorAll('.template-btn');
    
    templateButtons.forEach(btn => {
        btn.addEventListener('click', handleTemplateClick);
    });
}

/**
 * Handle template button click
 */
function handleTemplateClick(e) {
    const templateData = JSON.parse(e.target.dataset.template);
    
    // Fill form with template data
    const titleInput = document.getElementById('task-title');
    const categorySelect = document.getElementById('task-category');
    const prioritySelect = document.getElementById('task-priority');
    
    if (titleInput) titleInput.value = templateData.title;
    if (categorySelect) categorySelect.value = templateData.category;
    if (prioritySelect) prioritySelect.value = templateData.priority;
    
    // Focus on title input for editing
    if (titleInput) {
        titleInput.focus();
        titleInput.select();
    }
    
    showNotification('Template loaded! Edit if needed and press Enter to add.', 'info');
}

/**
 * ===== KEYBOARD SHORTCUTS SYSTEM =====
 */
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', handleKeyboardShortcuts);
    
    // Show shortcuts helper on first visit
    if (!localStorage.getItem('shortcuts_shown')) {
        showKeyboardShortcuts();
        localStorage.setItem('shortcuts_shown', 'true');
    }
}

/**
 * Handle keyboard shortcuts
 */
function handleKeyboardShortcuts(e) {
    // Don't trigger shortcuts when typing in inputs
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') {
        // Exception: Enter key in task title input
        if (e.key === 'Enter' && e.target.id === 'task-title') {
            e.preventDefault();
            const form = document.getElementById('add-task-form');
            if (form) {
                form.dispatchEvent(new Event('submit'));
            }
        }
        return;
    }
    
    // Global shortcuts
    switch(e.key) {
        case 'Escape':
            // Exit bulk mode or close modals
            if (bulkMode) {
                exitBulkMode();
            } else {
                closeCategoryModal();
            }
            break;
            
        case 'a':
        case 'A':
            if (e.ctrlKey) {
                e.preventDefault();
                if (!bulkMode) {
                    enterBulkMode();
                }
                // Select all tasks
                const selectAllCheckbox = document.getElementById('select-all-tasks');
                if (selectAllCheckbox) {
                    selectAllCheckbox.checked = true;
                    selectAllCheckbox.dispatchEvent(new Event('change'));
                }
            }
            break;
            
        case 'n':
        case 'N':
            if (e.ctrlKey) {
                e.preventDefault();
                const titleInput = document.getElementById('task-title');
                if (titleInput) {
                    titleInput.focus();
                }
            }
            break;
            
        case 'f':
        case 'F':
            if (e.ctrlKey) {
                e.preventDefault();
                const searchInput = document.getElementById('search-tasks');
                if (searchInput) {
                    searchInput.focus();
                }
            }
            break;
            
        case '?':
            e.preventDefault();
            showKeyboardShortcuts();
            break;
    }
}

/**
 * Show keyboard shortcuts helper
 */
function showKeyboardShortcuts() {
    // Remove existing helper
    const existingHelper = document.querySelector('.keyboard-shortcuts');
    if (existingHelper) {
        existingHelper.remove();
        return;
    }
    
    const helper = document.createElement('div');
    helper.className = 'keyboard-shortcuts';
    helper.innerHTML = `
        <h5>⌨️ Keyboard Shortcuts</h5>
        <div class="shortcut-item">
            <span>Add new task</span>
            <span class="shortcut-key">Ctrl + N</span>
        </div>
        <div class="shortcut-item">
            <span>Search tasks</span>
            <span class="shortcut-key">Ctrl + F</span>
        </div>
        <div class="shortcut-item">
            <span>Select all tasks</span>
            <span class="shortcut-key">Ctrl + A</span>
        </div>
        <div class="shortcut-item">
            <span>Cancel/Exit</span>
            <span class="shortcut-key">ESC</span>
        </div>
        <div class="shortcut-item">
            <span>Show shortcuts</span>
            <span class="shortcut-key">?</span>
        </div>
        <div class="shortcut-item">
            <span>Quick add (in input)</span>
            <span class="shortcut-key">Enter</span>
        </div>
    `;
    
    document.body.appendChild(helper);
    
    // Show with animation
    setTimeout(() => {
        helper.classList.add('show');
    }, 100);
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        helper.classList.remove('show');
        setTimeout(() => {
            if (helper.parentElement) {
                helper.remove();
            }
        }, 300);
    }, 5000);
}
