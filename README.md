# Taskify

A simple and elegant to-do list application built with vanilla HTML, CSS, and JavaScript.

## 🚀 Live Demo

[View the Live Demo](https://maxineathos.github.io/taskify)

## 📋 Features

- ✅ Create, read, update, and delete tasks
- ✅ Mark tasks as completed or pending
- ✅ Real-time updates without page reload
- ✅ Responsive design for mobile, tablet, and desktop
- ✅ Loading spinner for better UX
- ✅ Empty state message when no tasks exist
- ✅ Modal dialog for adding new tasks
- ✅ Smooth animations and transitions

## 🛠️ Tech Stack

- **HTML5** - Structure
- **CSS3** - Styling (Flexbox layout)
- **JavaScript (ES6+)** - Functionality
- **REST API** - Backend integration (Taskify API)

## 📦 Project Structure

```
taskify/
├── index.html
├── assets/
│   ├── css/
│   │   ├── style.css
│   │   └── responsive.css
│   ├── js/
│   │   └── main.js
│   ├── img/
│   │   ├── taskify_logo.svg
│   │   └── add_task_button.svg
│   └── favicon/
│       └── favicon.svg
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser
- Internet connection (for API calls)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/maxineathos/taskify.git
cd taskify
```

2. Open the project:
```bash
# Simply open index.html in your browser
# Or use a local server for better performance
python -m http.server 8000
# Then navigate to http://localhost:8000
```

## 📖 How to Use

1. **Add a Task**: Click the floating action button (➕) to open the dialog
2. **Fill the Form**: Enter a title and description for your task
3. **Submit**: Click "Add Task" button
4. **Mark as Complete**: Click "Mark as completed" on any task
5. **Delete**: Click "Delete" to remove a task
6. **Close Dialog**: Press ESC or click "Cancel" button

## 🎨 Design Features

- **Color Scheme**:
  - Primary Green: `#008414` (Completed tasks)
  - Accent Yellow: `#FFCC00` (Pending tasks)
  - Dark: `#000` (Header/Footer)
  - Light Gray: `#E6E6E6` (Background)

- **Responsive Breakpoints**:
  - Mobile: < 768px
  - Tablet: 769px - 1024px
  - Desktop: > 1025px

## 🔌 API Integration

This application integrates with the Taskify API:
- **Base URL**: `https://taskify-api-wc8s.onrender.com/tasks`
- **Endpoints**:
  - `GET /tasks` - Fetch all tasks
  - `POST /tasks` - Create a new task
  - `PUT /tasks/:id` - Update task status
  - `DELETE /tasks/:id` - Delete a task

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- 📱 Mobile devices (320px and up)
- 📱 Tablets (768px and up)
- 💻 Desktop screens (1024px and up)

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**Maxine Athos**
- LinkedIn: [@maxineathos](https://www.linkedin.com/in/maxineathos/)
- GitHub: [@maxineathos](https://github.com/maxineathos)

---

Made with ❤️ as a personal project
