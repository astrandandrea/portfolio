const projects = [
  {
    id: "childrens-game",
    title: "Interactive Children's Game",
    category: "Personal Project / iOS Development",

    description:
      "An independently developed iPad game for children, built around exploration and playful interactions.",

    details: `A personal project combining my interests in design, programming and interactive experiences. The game allows children to explore different rooms, interact with everyday objects and discover mini-games. The interactions are designed to be intuitive and encourage exploration without relying on written instructions.

I developed the game independently using Swift and SpriteKit. The game is structured around multiple scenes, with functionality such as object interactions, drag-and-drop mechanics, snap positions, navigation and resetting game environments.`,

    technologies: [
      "Swift",
      "SpriteKit",
      "Xcode"
    ],

    skills: [
      "Game Development",
      "UI Design",
      "Interaction Design",
      "Touch Interactions",
      "State Management"
    ],

    cover: "/images/childrens game/IMG_0323.PNG",

    images: [
      "/images/childrens game/IMG_0323.PNG",
      "/images/childrens game/IMG_0324.PNG",
      "/images/childrens game/IMG_0325.PNG",
      "/images/childrens game/IMG_0326.PNG",
      "/images/childrens game/IMG_0327.PNG",
      "/images/childrens game/IMG_0328.PNG",
      "/images/childrens game/IMG_0329.PNG",
      "/images/childrens game/IMG_0330.PNG",
      "/images/childrens game/IMG_0331.PNG"
    ]
  },

  {
    id: "study-room",
    title: "Live Study Room",
    category: "Academic Project / Web Development",

    description:
      "A shared virtual study environment combining real-time functionality, synchronized Pomodoro timers and integrated YouTube videos.",

    details: `Live Study Room was developed together with Ebba Johansson as part of a course in advanced web programming. The idea was to create a digital environment where users could study together remotely and stay motivated through shared study sessions.

The application allows users to create, browse, join and save study rooms. React is used to manage the interface and application state, while Supabase handles shared data and real-time updates. Synchronized Pomodoro timers and integrated YouTube videos support a shared study experience across different users.`,

    technologies: [
      "React",
      "JavaScript",
      "HTML",
      "CSS",
      "React Router",
      "Supabase",
      "Google Sign-In",
      "Vercel"
    ],

    skills: [
      "Frontend Development",
      "State Management",
      "Real-Time Data",
      "Database Integration",
      "Authentication",
      "Responsive Design",
      "Component-Based Development"
    ],

    cover: "/images/StudyRoom/Main.png",

    images: [
      "/images/StudyRoom/Main.png",
      "/images/StudyRoom/browserooms.png",
      "/images/StudyRoom/createroom.png",
      "/images/StudyRoom/openroom.png",
      "/images/StudyRoom/savedroom.png"
    ]
  },

  {
    id: "ux-design",
    title: "Climate-Friendly Shopping",
    category: "Academic & Professional Project / UX/UI Design",

    description:
      "An interactive educational experience exploring the environmental impact of everyday shopping decisions, developed for Visualization Center C.",

    details: `An interactive experience designed to encourage reflection on how everyday shopping choices affect the environment. The project was initially developed as part of a UX course during my studies in Media Technology and Engineering.

My main focus was interface and component design in Figma. I worked with reusable components, variables and animations to create interactive prototypes and communicate how the interface should function. I collaborated closely with the developer responsible for implementing the designed components.

Following the academic project, our team was employed to continue developing the experience, which was presented at Visualization Center C.`,

    technologies: [
      "Figma",
      "Figma Variables",
      "Figma Animations",
      "Interactive Components"
    ],

    skills: [
      "UX/UI Design",
      "Interaction Design",
      "Component Design",
      "User Research",
      "User-Centered Design",
      "Prototyping",
      "Usability Testing",
      "Design-Developer Collaboration"
    ],

    cover: "/images/UX/uximg1.png",

    images: [
      "/images/UX/uximg1.png",
      "/images/UX/uximg2.png",
      "/images/UX/uximg3.png",
      "/images/UX/uximg4.png",
      "/images/UX/uximg5.png",
      "/images/UX/uximg6.png",
      "/images/UX/uximg7.png"
    ]
  },

  {
    id: "bachelor-project",
    title: "Soundscaping Children's Books",
    category: "Bachelor's Thesis / Mobile Development & AI",

    description:
      "A mobile application exploring how artificial intelligence and sound can create a more immersive reading experience for children.",

    details: `Developed as part of my bachelor's thesis, this project explores how sound and artificial intelligence can enhance the experience of reading children's books aloud. The application follows the story during reading and enriches it with relevant sound effects and music.

The project combines a mobile interface with speech recognition, text processing and AI-generated audio. The application includes a book library, reading interfaces and functionality for following the progression of a story. Different technologies were integrated to connect the reading experience with relevant audio content.`,

    technologies: [
      "React Native",
      "TypeScript",
      "Expo",
      "Python",
      "WebSockets",
      "AudioGen",
      "MusicGen",
      "Mixtral-8x7B"
    ],

    skills: [
      "Mobile Development",
      "AI Integration",
      "Speech Recognition",
      "Audio Processing",
      "Interaction Design",
      "Frontend Development"
    ],

    cover: "/images/KandidatProjekt/home.png",

    images: [
      "/images/KandidatProjekt/home.png",
      "/images/KandidatProjekt/library.png",
      "/images/KandidatProjekt/book.png",
      "/images/KandidatProjekt/text.png",
      "/images/KandidatProjekt/questions.png"
    ],

    portrait: true
  },

  {
    id: "star-wars",
    title: "Star Wars Interactions",
    category: "Academic Project / Information Visualization",

    description:
      "An interactive network visualization exploring character relationships and interactions across the Star Wars films.",

    details: `An academic project developed together with Ebba Johansson, focusing on how interactive visualization can make complex relationships easier to explore and understand. Character interactions across the Star Wars films are represented through interactive network graphs.

The visualization was developed using D3.js and includes interactive controls for selecting episodes, filtering connections based on their strength and hiding isolated characters. Two visualizations allow users to compare character networks across different episodes.`,

    technologies: [
      "D3.js",
      "JavaScript",
      "HTML",
      "CSS",
      "GitHub",
      "Vercel"
    ],

    skills: [
      "Information Visualization",
      "Data Visualization",
      "Network Visualization",
      "Data Filtering",
      "Interactive Web Development"
    ],

    demo: "https://tnm111a4.vercel.app/",

    cover: "/images/StarWars interactions/SW1.png",

    images: [
      "/images/StarWars interactions/SW1.png",
      "/images/StarWars interactions/SW2.png",
      "/images/StarWars interactions/SW3.png"
    ]
  },

  {
          id: "barnbreak",
          title: "BarnBreak – 2D Platform Game",
          category: "Academic Project / Game Development",

          description:
            "A 2D platform game developed in Unity, exploring fundamental game programming principles and interactive game mechanics.",

          details: `BarnBreak was developed as part of a game programming course, focusing on the implementation of fundamental game mechanics in a 2D environment.

      The game includes player movement, enemies, collision detection, level transitions and game state management. Unity was used as the game engine, with C# handling gameplay logic and interactions.`,

          technologies: [
            "Unity 2D",
            "C#"
          ],

          skills: [
            "Game Development",
            "Object-Oriented Programming",
            "Game Physics",
            "Collision Detection",
            "State Management",
            "Level Design"
          ],

      videos: [
        "/images/BarnBreak/barnBreakClip1.mp4",
        "/images/BarnBreak/barnBreakClip2.mp4",
        "/images/BarnBreak/barnBreakClip3.mp4"
      ],

      images: []
    }
  ];

  export default projects;
