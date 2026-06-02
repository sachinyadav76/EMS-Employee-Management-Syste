export const employees = [
  {
    id: 1,
    firstName: "Amod",
    email: "employee1@gmail.com",
    password: "123",

    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 0,
    },

    tasks: [
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Design Login Page",
        taskDescription: "Create responsive login UI in React.",
        taskDate: "2026-05-24",
        category: "Frontend",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix Navbar Bug",
        taskDescription: "Resolve mobile navbar alignment issue.",
        taskDate: "2026-05-20",
        category: "Bug Fix",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Create Dashboard",
        taskDescription: "Build employee dashboard using React.",
        taskDate: "2026-05-26",
        category: "Frontend",
      },
    ],
  },

  {
    id: 2,
    firstName: "Rahul",
    email: "employee2@gmail.com",
    password: "123",

    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1,
    },

    tasks: [
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "API Integration",
        taskDescription: "Connect frontend with backend API.",
        taskDate: "2026-05-24",
        category: "Backend",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Update Profile Page",
        taskDescription: "Add edit profile functionality.",
        taskDate: "2026-05-18",
        category: "Frontend",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Database Backup",
        taskDescription: "Take weekly database backup.",
        taskDate: "2026-05-19",
        category: "Database",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Authentication System",
        taskDescription: "Implement JWT authentication.",
        taskDate: "2026-05-28",
        category: "Security",
      },
    ],
  },

  {
    id: 3,
    firstName: "Nitish",
    email: "employee3@gmail.com",
    password: "123",

    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1,
    },

    tasks: [
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Sidebar",
        taskDescription: "Develop collapsible sidebar component.",
        taskDate: "2026-05-25",
        category: "UI",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Add Dark Mode",
        taskDescription: "Implement dark theme toggle.",
        taskDate: "2026-05-21",
        category: "Frontend",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Optimize Images",
        taskDescription: "Reduce image loading time.",
        taskDate: "2026-05-22",
        category: "Performance",
      },
    ],
  },

  {
    id: 4,
    firstName: "Radha",
    email: "employee4@gmail.com",
    password: "123",

    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1,
    },

    tasks: [
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Write Documentation",
        taskDescription: "Prepare project setup documentation.",
        taskDate: "2026-05-24",
        category: "Documentation",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Setup Redux",
        taskDescription: "Configure Redux Toolkit in project.",
        taskDate: "2026-05-17",
        category: "State Management",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Create Charts",
        taskDescription: "Add analytics charts in dashboard.",
        taskDate: "2026-05-29",
        category: "Data Visualization",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Deploy App",
        taskDescription: "Deploy project to hosting server.",
        taskDate: "2026-05-23",
        category: "Deployment",
      },
    ],
  },

  {
    id: 5,
    firstName: "Sachin",
    email: "employee5@gmail.com",
    password: "123",

    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0,
    },

    tasks: [
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Testing Components",
        taskDescription: "Test React components using Jest.",
        taskDate: "2026-05-24",
        category: "Testing",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix Footer UI",
        taskDescription: "Correct footer responsiveness issue.",
        taskDate: "2026-05-16",
        category: "UI",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Create Notification System",
        taskDescription: "Implement toast notifications.",
        taskDate: "2026-05-30",
        category: "Frontend",
      },
    ],
  },
];

const admin = [
  {
    id: 101,
    email: "admin@gmail.com",
    password: "123",
  },
];

export const setLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("admin", JSON.stringify(admin));
};

export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem("employees")) || [];
  const admin = JSON.parse(localStorage.getItem("admin")) || [];

  return { employees, admin };
};
