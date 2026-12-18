# SkillSwap – Peer-to-Peer Student Skill Exchange Platform

\<p align="center">   \<b>Learn Together. Share Skills. Grow Together.\</b> \</p>

\<p align="center">   A platform that connects students to exchange knowledge, discover new skills, and learn collaboratively. \</p>

\<p align="center">   \<a href="[https://skillswap-delta-puce.vercel.app/](https://skillswap-delta-puce.vercel.app/)">Live Demo\</a> •   \<a href="[https://github.com/SanjogRam619/SkillSwap](https://github.com/SanjogRam619/SkillSwap)">GitHub Repository\</a> \</p>

---

## 📌 Project Overview

**SkillSwap** is a peer-to-peer student skill exchange platform designed to encourage collaborative learning and knowledge sharing.

The platform allows students to create profiles, list the skills they can teach, mention the skills they want to learn, explore other students, and send skill exchange requests.

The main objective is to create a student community where knowledge can be shared and skills can be developed through mutual learning.

## ✨ Key Features

- **Student Registration:** Create an account using email and password.
- **Secure Authentication:** Firebase Authentication for user login and registration.
- **Personalized Dashboard:** View profile information, skills to teach, and skills to learn.
- **Explore Students:** Discover other students and their available skills.
- **Skill Discovery:** Search and filter student profiles based on skills.
- **Skill Matching:** Identify students with complementary learning interests.
- **Exchange Requests:** Send and manage incoming and outgoing skill exchange requests.
- **Cloud Database:** Store and retrieve student information using Firebase Cloud Firestore.

## 🛠️ Technology Stack

| Technology              | Purpose                                    |
| ----------------------- | ------------------------------------------ |
| HTML5                   | Structure of the application               |
| CSS3                    | Styling and responsive interface           |
| JavaScript              | Application logic and interactivity        |
| Firebase Authentication | User registration and login                |
| Cloud Firestore         | Database management                        |
| Git & GitHub            | Version control and source code management |
| Vercel                  | Application deployment and hosting         |

## 📸 Application Screenshots

### 1. Home Page

The landing page introduces SkillSwap, explains its purpose, and provides navigation to the platform.
<img width="1599" height="759" alt="image" src="https://github.com/user-attachments/assets/6192cf3d-f010-40f3-ae5b-f880a834c340" />

### 2. Student Dashboard

The dashboard displays the logged-in student's profile information, including skills they can teach and skills they want to learn.
<img width="1600" height="748" alt="image (1)" src="https://github.com/user-attachments/assets/db5ff329-98f0-4f53-b544-2c52e3717a4d" />

### 3. Explore Students

Students can explore other users, discover available skills, and identify potential skill exchange partners.
<img width="1600" height="758" alt="image (3)" src="https://github.com/user-attachments/assets/0bfb6f46-3346-4e9e-a594-ca67d9a39413" />

### 4. Exchange Requests

The requests section allows students to view and manage incoming and outgoing skill exchange requests.
<img width="1600" height="756" alt="image (2)" src="https://github.com/user-attachments/assets/43add58a-cff5-4d2e-a9c1-fbc5bb353302" />

## 📂 Project Structure

```text
SkillSwap/
│
├── css/
│   └── style.css
│
├── js/
│   ├── firebase.js
│   ├── main.js
│   ├── register.js
│   ├── login.js
│   ├── dashboard.js
│   ├── explore.js
│   └── requests.js
│
├── screenshots/
│   ├── home.png
│   ├── dashboard.png
│   ├── explore.png
│   └── requests.png
│
├── index.html
├── login.html
├── register.html
├── dashboard.html
├── explore.html
└── requests.html
```

*Note: The structure above represents the intended organization. Adjust filenames if your repository uses a different structure.*

## ⚙️ Installation and Setup

Follow these steps to run SkillSwap locally.

### Prerequisites

- A modern web browser.
- Visual Studio Code (recommended).
- A Firebase account.
- Git installed on your system.

### Step 1: Clone the Repository

```bash
git clone https://github.com/SanjogRam619/SkillSwap.git
```

### Step 2: Open the Project

```bash
cd SkillSwap
code .
```

### Step 3: Configure Firebase

1. Open the [Firebase Console](https://console.firebase.google.com/).
2. Create or select your Firebase project.
3. Register a web application.
4. Copy your Firebase web configuration.
5. Add the configuration to `js/firebase.js`.
6. Enable Email/Password authentication.
7. Create a Cloud Firestore database.

### Step 4: Run the Application

Open the project folder in Visual Studio Code and launch `index.html` using the Live Server extension.

The application should open in your browser.

## 🔥 Firebase Database Structure

The application uses Cloud Firestore to store and manage student information.

| Collection         | Description                                                     |
| ------------------ | --------------------------------------------------------------- |
| `users`            | Stores individual student account information and profile data. |
| `publicProfiles`   | Stores student profile information used for discovery.          |
| `exchangeRequests` | Stores skill exchange request information and request status.   |

## 🚀 Deployment

SkillSwap is deployed using **Vercel**, allowing users to access the application through a public URL.

**Live Application:** [https://skillswap-delta-puce.vercel.app/](https://skillswap-delta-puce.vercel.app/)

**GitHub Repository:** [https://github.com/SanjogRam619/SkillSwap](https://github.com/SanjogRam619/SkillSwap)

## 🔮 Future Enhancements

- Real-time chat between students.
- Email notifications for exchange requests.
- Advanced skill-based recommendation system.
- Student ratings and feedback.
- Improved mobile responsiveness.
- Scheduling and tracking skill exchange sessions.

## 🎯 Learning Outcomes

Through this project, we gained practical experience in:

- Frontend development using HTML, CSS, and JavaScript.
- Implementing Firebase Authentication.
- Managing application data using Cloud Firestore.
- Performing CRUD operations.
- Integrating frontend applications with cloud services.
- Version control using Git and GitHub.
- Deploying a web application using Vercel.

## 👨‍💻 Acknowledgement

SkillSwap was developed as an academic project to demonstrate the practical implementation of web development technologies and cloud-based services.

The project reflects our understanding of collaborative learning, student engagement, and technology-driven knowledge sharing.

---

\<p align="center">
&#x20; \<b>SkillSwap – Learn Together. Share Skills. Grow Together.\</b>
\</p>
