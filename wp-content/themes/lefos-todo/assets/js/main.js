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
    
    // Φόρτωση tasks (για τώρα θα δείξουμε dummy data)
    loadInitialTasks();
    
    // Ενημέρωση στατιστικών
    updateStats();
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
}

/**
 * Χειρισμός προσθήκης νέου task
 */
function handleAddTask(e) {
    e.preventDefault(); // Σταματάμε το default submit
    
    const titleInput = document.getElementById('task-title');
    const categorySelect = document.getElementById('task-category');
    
    const taskData = {
        title: titleInput.value.trim(),
        category: categorySelect.value,
        status: 'pending'
    };
    
    if (taskData.title === '') {
        alert('Please enter a task title!');
        return;
    }
    
    // Στέλνουμε το task στη βάση δεδομένων μέσω AJAX
    saveTaskToDatabase(taskData, titleInput, categorySelect);
}

/**
 * Αποθήκευση task στη βάση δεδομένων
 */
function saveTaskToDatabase(taskData, titleInput, categorySelect) {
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
            nonce: lefos_ajax.nonce
        },
        success: function(response) {
            if (response.success) {
                // Προσθέτουμε το task στη λίστα
                const newTaskData = {
                    id: response.data.id,
                    title: response.data.title,
                    category: response.data.category,
                    status: response.data.status
                };
                
                addTaskToList(newTaskData);
                
                // Καθαρίζουμε τη φόρμα
                titleInput.value = '';
                categorySelect.value = 'general';
                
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
    
    const statusClass = task.status === 'completed' ? 'completed' : 'pending';
    const checkedAttribute = task.status === 'completed' ? 'checked' : '';
    
    return `
        <div class="task-item ${statusClass}" data-id="${task.id}" data-status="${task.status}" data-category="${task.category}">
            <div class="task-content">
                <label class="task-checkbox">
                    <input type="checkbox" ${checkedAttribute} onchange="toggleTaskStatus(this)">
                    <span class="checkmark"></span>
                </label>
                <div class="task-details">
                    <span class="task-title">${task.title}</span>
                    <span class="task-category">${categoryIcons[task.category]} ${task.category}</span>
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
 * Edit task (placeholder για τώρα)
 */
function editTask(button) {
    alert('Edit functionality coming soon!');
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
