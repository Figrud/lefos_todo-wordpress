/**
 * LEFOS TODO - MAIN JAVASCRIPT
 * 
 * Εδώ θα γράψουμε όλη τη λογική για το Todo App μας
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
    
    // Για τώρα θα προσθέτουμε το task απευθείας στη λίστα
    // Στα επόμενα βήματα θα το στείλουμε στη βάση δεδομένων
    addTaskToList(taskData);
    
    // Καθαρίζουμε τη φόρμα
    titleInput.value = '';
    categorySelect.value = 'general';
    
    // Ενημερώνουμε τα στατιστικά
    updateStats();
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
        <div class="task-item ${statusClass}" data-status="${task.status}" data-category="${task.category}">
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
 * Φόρτωση αρχικών tasks (dummy data για τώρα)
 */
function loadInitialTasks() {
    const dummyTasks = [
        { title: 'Welcome to Lefos Todo!', category: 'general', status: 'pending' },
        { title: 'Complete project documentation', category: 'work', status: 'completed' },
        { title: 'Buy groceries', category: 'shopping', status: 'pending' },
        { title: 'Call mom', category: 'personal', status: 'pending' }
    ];
    
    const tasksContainer = document.getElementById('tasks-container');
    tasksContainer.innerHTML = ''; // Καθαρίζουμε το loading
    
    dummyTasks.forEach(task => {
        addTaskToList(task);
    });
}

/**
 * Toggle task status (completed/pending)
 */
function toggleTaskStatus(checkbox) {
    const taskItem = checkbox.closest('.task-item');
    const isCompleted = checkbox.checked;
    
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
        taskItem.remove();
        updateStats();
    }
}
