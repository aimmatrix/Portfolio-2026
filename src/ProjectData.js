export const selectedWork = [
    {
        id: 1,
        title: "PITSTOP",
        category: "Full-Stack F1 Platform",
        tech: ["Express.js", "MongoDB", "Multer"],
        description: "A comprehensive social platform for F1 enthusiasts allowing image uploads, community discussions, and race tracking.",
        highlight: "RESTful Routing & Media Handling",
        link: "https://github.com/aimmatrix/Pitstop",
        image: null, // Placeholder
        caseStudy: {
            challenge: "Managing high-volume media uploads and real-time social interactions without compromising server performance.",
            solutions: [
                {
                    title: "Optimized Media Handling",
                    desc: "Implemented Multer middleware for efficient multi-part form data processing, ensuring large image uploads don't block the Node.js event loop."
                },
                {
                    title: "NoSQL Schema Design",
                    desc: "Architected a flexible MongoDB schema using document embedding for comments and referencing for user profiles, optimizing read speeds for social feeds."
                },
                {
                    title: "RESTful Efficiency",
                    desc: "Developed structured Express.js routing with custom middleware for input validation and centralized error handling, ensuring a 99% success rate on API requests."
                }
            ]
        }
    },
    {
        id: 2,
        title: "STASH AI",
        category: "FinTech Management",
        tech: ["TypeScript", "SQL", "React"],
        description: "Intelligent financial tracking tool providing real-time transaction analysis and budget forecasting.",
        highlight: "Type-Safety & Real-Time Data",
        link: "https://github.com/aimmatrix/StashAI",
        image: null, // Placeholder
        caseStudy: {
            challenge: "Maintaining 100% data integrity and type safety in a financial environment where floating-point errors or 'undefined' values can lead to critical failures.",
            solutions: [
                {
                    title: "Strict Typing",
                    desc: "Leveraged TypeScript’s advanced utility types and interfaces to ensure that every transaction, balance, and user object is strictly validated at compile-time."
                },
                {
                    title: "Relational Integrity",
                    desc: "Designed a normalized SQL database schema with ACID-compliant transactions, preventing data anomalies during concurrent account updates."
                },
                {
                    title: "Precision Engineering",
                    desc: "Implemented a custom decimal-handling logic to avoid standard JavaScript floating-point inaccuracies, ensuring every penny in a user's stash is accounted for accurately."
                }
            ]
        }
    }
];

export const logicGames = [
    {
        id: 1,
        title: "Star Wars Battle",
        tech: ["JavaScript", "HTML5 Canvas"],
        description: "Space shooter game leveraging raw canvas rendering and collision mechanics.",
    },
    {
        id: 2,
        title: "Flappy Bird Clone",
        tech: ["Java", "OOP Principles"],
        description: "Faithful recreation of the classic game strictly implementing Object-Oriented patterns.",
    }
];

export const skills = [
    {
        category: "Languages",
        items: ["Java", "Python", "TypeScript", "JavaScript (ES6+)", "SQL", "C++"]
    },
    {
        category: "Backend",
        items: ["Node.js", "Express.js", "MongoDB", "RESTful APIs", "Multer"]
    },
    {
        category: "Frontend",
        items: ["React", "HTML5", "CSS3", "Tailwind CSS", "DOM Manipulation"]
    },
    {
        category: "Tools",
        items: ["Git", "GitHub", "VS Code", "Postman"]
    }
];
