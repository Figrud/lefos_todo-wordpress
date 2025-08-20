# 📝 Lefos Todo - Complete WordPress Todo Application

> A modern, feature-rich todo application built with WordPress, featuring advanced task management, search, bulk actions, and more!

[![WordPress](https://img.shields.io/badge/WordPress-6.x-blue.svg)](https://wordpress.org/)
[![PHP](https://img.shields.io/badge/PHP-7.4+-purple.svg)](https://php.net/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow.svg)](https://javascript.info/)
[![CSS3](https://img.shields.io/badge/CSS3-Modern-blue.svg)](https://developer.mozilla.org/en-US/docs/Web/CSS)

## 🌟 Features

### ⚡ Core Functionality
- ✅ **CRUD Operations** - Create, Read, Update, Delete tasks
- 📊 **Priority System** - High, Medium, Low priorities with color coding
- 📅 **Due Dates** - Visual indicators for overdue, today, upcoming tasks
- 🏷️ **Category Management** - Custom categories with colors and icons
- ✅ **Task Status** - Mark tasks as completed with visual feedback

### 🔍 Advanced Search & Filtering
- 🔍 **Live Search** - Real-time search with text highlighting
- 🎯 **Advanced Filters** - Filter by priority, category, due date
- 📊 **Results Counter** - Shows filtered results count
- 🧹 **Clear Filters** - One-click filter reset

### ⚡ Bulk Actions
- ☑️ **Multi-Selection** - Select multiple tasks with checkboxes
- ✅ **Bulk Complete** - Mark multiple tasks as completed
- 🗑️ **Bulk Delete** - Delete multiple tasks at once
- 🎯 **Bulk Priority** - Change priority for multiple tasks
- 📋 **Select All** - Quick selection of all tasks

### 📋 Task Templates
- 📧 **Email Template** - "Check emails" (Work, Medium priority)
- 🛒 **Shopping Template** - "Weekly grocery shopping" (Shopping, Low)
- 🏃‍♂️ **Workout Template** - "Morning workout" (Personal, High)
- 🎯 **Goals Template** - "Review daily goals" (Personal, Medium)
- 👥 **Meeting Template** - "Team meeting preparation" (Work, High)

### ⌨️ Keyboard Shortcuts
- `Ctrl + N` - Focus on new task input
- `Ctrl + F` - Focus on search field
- `Ctrl + A` - Select all tasks (enters bulk mode)
- `ESC` - Exit bulk mode or close modals
- `Enter` - Quick add task from input field
- `?` - Show keyboard shortcuts helper

### 🎨 User Experience
- 📱 **Responsive Design** - Mobile and desktop optimized
- 🎭 **Smooth Animations** - CSS transitions and animations
- 🔔 **Notifications** - Success, error, and info messages
- 💾 **Local Storage** - Persistent settings and categories
- 🎨 **Modern UI** - Clean, professional interface

## 🚀 Installation

### Prerequisites
- WordPress 6.x or higher
- PHP 7.4 or higher
- MySQL 5.7 or higher
- XAMPP/LAMP/WAMP (for local development)

### Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Figrud/lefos_todo-wordpress.git
   cd lefos_todo-wordpress
   ```

2. **WordPress Setup:**
   - Copy to your WordPress `wp-content/themes/` directory
   - Activate the "Lefos Todo" theme in WordPress admin
   - The theme will automatically create the necessary database tables

3. **Access the application:**
   - Navigate to your WordPress site
   - The todo application will be your homepage

## 🏗️ Technical Architecture

### WordPress Integration
- **Custom Post Type** - `lefos_todo` for task storage
- **Custom Meta Fields** - Priority, due date, category, status
- **AJAX Handlers** - Asynchronous task operations
- **WordPress Hooks** - Proper integration with WordPress core

### Frontend Technologies
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Variables, Flexbox, Grid
- **JavaScript ES6** - Modern JavaScript with async operations
- **jQuery** - WordPress compatibility and AJAX

### Database Schema
```sql
wp_posts (lefos_todo post type)
├── post_title (Task title)
├── post_content (Task description)
├── post_status (publish/draft)
└── post_date (Creation date)

wp_postmeta
├── task_priority (high/medium/low)
├── task_category (category slug)
├── task_due_date (YYYY-MM-DD)
├── task_status (pending/completed)
└── task_created_date (timestamp)
```

## 📱 Screenshots

### Main Interface
![Todo Interface](screenshots/main-interface.png)

### Search & Filters
![Search Filters](screenshots/search-filters.png)

### Category Management
![Categories](screenshots/category-management.png)

### Bulk Actions
![Bulk Actions](screenshots/bulk-actions.png)

## 🔧 Development

### File Structure
```
lefos_todo-wordpress/
├── wp-content/themes/lefos-todo/
│   ├── style.css              # Theme information
│   ├── index.php              # Main template
│   ├── header.php             # Header template
│   ├── footer.php             # Footer template
│   ├── functions.php          # WordPress functions & AJAX handlers
│   └── assets/
│       ├── css/
│       │   └── main.css       # Main stylesheet
│       └── js/
│           └── main.js        # Main JavaScript
├── README.md
└── screenshots/
```

### Key Features Implementation

#### AJAX Task Operations
```php
// Add task
add_action('wp_ajax_lefos_add_task', 'lefos_add_task_callback');
add_action('wp_ajax_nopriv_lefos_add_task', 'lefos_add_task_callback');

// Update task
add_action('wp_ajax_lefos_update_task', 'lefos_update_task_callback');
add_action('wp_ajax_nopriv_lefos_update_task', 'lefos_update_task_callback');
```

#### Search & Filter System
```javascript
function applyFiltersAndSearch() {
    const searchQuery = document.getElementById('search-tasks')?.value.toLowerCase() || '';
    const priorityFilter = document.getElementById('filter-priority')?.value || '';
    // Combined filtering logic with real-time updates
}
```

#### Category Management
```javascript
function saveCategory(categoryData) {
    let categories = getStoredCategories();
    categories.push(categoryData);
    localStorage.setItem('lefos_categories', JSON.stringify(categories));
}
```

## 🎯 Usage Examples

### Adding a Task
1. Enter task title in the input field
2. Select category and priority
3. Set due date (optional)
4. Click "Add Task" or press Enter

### Using Templates
1. Click on any template button (e.g., "📧 Check Emails")
2. The form will be pre-filled with template data
3. Edit if needed and add the task

### Bulk Actions
1. Press `Ctrl+A` to enter bulk mode
2. Select multiple tasks using checkboxes
3. Use bulk action buttons (Complete, Delete, Change Priority)

### Search & Filter
1. Type in the search box to find tasks
2. Use filter dropdowns to narrow results
3. Clear filters with the "Clear All Filters" button

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Guidelines
- Follow WordPress coding standards
- Test on multiple devices and browsers
- Update documentation for new features
- Maintain backward compatibility

## 📝 License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.

## 👤 Author

**Figrud**
- GitHub: [@Figrud](https://github.com/Figrud)
- Repository: [lefos_todo-wordpress](https://github.com/Figrud/lefos_todo-wordpress)

## 🙏 Acknowledgments

- WordPress community for the excellent documentation
- Modern CSS and JavaScript best practices
- UI/UX inspiration from modern todo applications

## 🚀 Future Enhancements

- [ ] Progressive Web App (PWA) conversion
- [ ] Drag & drop task reordering
- [ ] Task attachments and notes
- [ ] Team collaboration features
- [ ] Advanced reporting and analytics
- [ ] Export/Import functionality
- [ ] Dark mode theme
- [ ] Mobile app version

---

⭐ If you found this project helpful, please give it a star!

Made with ❤️ and WordPress
