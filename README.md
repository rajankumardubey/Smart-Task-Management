# Smart Task Management System

## 📌 Project Overview
The **Smart Task Management System** is an Android-based application designed to help users efficiently manage tasks, notes, and daily activities using intelligent prioritization, reminders, and productivity analytics.  
Unlike traditional to-do or diary applications, this system focuses on **decision-support logic** to assist users in planning, prioritizing, and completing tasks effectively.

The application combines **attractive UI elements** (custom fonts, colors, stickers) with **smart task-handling logic**, making it both engaging and functional.

## 🎯 Objectives
- To design a task management system that goes beyond basic to-do lists
- To implement smart prioritization based on deadlines and task behavior
- To provide intelligent notifications instead of static reminders
- To convert notes into actionable tasks
- To analyze user productivity and task completion patterns
- To improve time management and reduce procrastination

## 🧠 Key Features

### 1. Smart Task Creation & Management
- Create tasks with title, description, deadline, and category
- Edit, delete, and reschedule tasks
- Mark tasks as completed or pending

### 2. Intelligent Task Prioritization
Task priority is determined using:
- Deadline proximity
- Task overdue duration
- Number of times task was postponed

Priority Levels:
- High
- Medium
- Low

> Priority is updated dynamically using rule-based logic.

### 3. Smart Notes / Diary System
- Create notes using:
  - Attractive fonts
  - Color themes
  - Stickers and highlights
- Keyword-based detection (e.g., *submit, exam, meeting*)
- Suggests converting notes into tasks automatically

### 4. Intelligent Notifications
- Timely task reminders
- Detects ignored or snoozed tasks
- Suggests rescheduling if a task is missed repeatedly
- Reduces unnecessary notifications based on user behavior

### 5. Productivity Analytics Dashboard
- Daily / weekly / monthly task completion statistics
- Productivity trends visualization
- Identification of peak productive hours
- Pending vs completed task ratio

### 6. User-Friendly UI/UX
- Clean and modern interface
- Custom color palettes
- Font customization
- Minimalist yet functional design

## 🛠️ Technology Stack

| Layer | Technology |
|-----|-----------|
| Platform | Android |
| Language | Kotlin / Java |
| Database | Room / SQLite |
| Architecture | MVVM |
| Notifications | Android Notification Manager |
| Charts | MPAndroidChart |
| UI | Material Design |

## 🧩 System Architecture
- **UI Layer**: Activities / Fragments
- **ViewModel Layer**: Business logic and data handling
- **Repository Layer**: Database operations
- **Database Layer**: Room / SQLite

## 🔄 Application Workflow
1. User creates a task or note
2. System stores data in local database
3. Priority logic evaluates task importance
4. Notifications are scheduled dynamically
5. User interactions are tracked
6. Analytics module processes task performance data
7. Dashboard displays insights

## 📊 Smart Logic (Rule-Based)
- If deadline < 24 hours → High priority
- If task postponed ≥ 2 times → Increase priority
- If task overdue → Alert user with suggestion
- If note contains action keywords → Suggest task creation

## 🚀 Future Enhancements
- AI-based priority prediction
- Cloud sync using Firebase
- Voice-based task creation
- Mood-based task recommendations
- Cross-device synchronization

## 📚 Use Cases
- Students managing assignments and exams
- Professionals handling work schedules
- Individuals tracking personal goals and habits

## 🧪 Testing
- Functional testing for task creation and reminders
- UI testing for responsiveness
- Database testing for data persistence

## ⚙️ Project Setup & Installation

This project can be set up using either **Git Clone** or **manual import** in Android Studio.

### 🔹 Method 1: Clone the Repository (Recommended)

#### Prerequisites
- Android Studio (latest stable version)
- Git installed
- Android SDK (API level as specified in Gradle)

#### Steps
1. Open Android Studio
2. Select **File → New → Project from Version Control**
3. Choose **Git**
4. Paste the repository URL:
5. Click **Clone**
6. Wait for Gradle to sync
7. Connect an emulator or physical device
8. Click **Run ▶**

## 📌 Conclusion
The Smart Task Management System demonstrates how traditional task and note-taking applications can be enhanced using intelligent logic and analytics. The project emphasizes productivity, usability, and smart decision-making, making it suitable for academic submission and real-world usage.

## 👨‍💻 Developed By
**Rajan**

## 📜 License
This project is developed for academic purposes.
