/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Sanjana Shukla",
  title: "Hi all, I'm Sanjana",
  subTitle: emoji(
    "A passionate and aspiring Software Developer 🚀 having an experience of building Web applications with JavaScript / Reactjs / Nodejs / Flask and some other cool libraries and frameworks."
  ),
  resumeLink:
  "https://drive.google.com/file/d/1g5JE0zUFhm1ZESTNGluVxPufbgXuOlmu/view?usp=sharing", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/sanjanashukla19",
  linkedin: "https://www.linkedin.com/in/sanjana-sh620/",
  gmail: "sanjanashukla6203@gmail.com",
  // gitlab: "https://gitlab.com/saadpasta",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "CRAZY SOFTWARE DEVELOPER WHO WANTS TO EXPLORE EVERY TECH STACK",
  skills: [
    emoji(
      "⚡ Develop highly interactive Front end / User Interfaces for your web applications"
    ),
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "html-5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "css3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "reactjs",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "nodejs",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "npm",
      fontAwesomeClassname: "fab fa-npm"
    },
    {
      skillName: "sql-database",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "firebase",
      fontAwesomeClassname: "fas fa-fire"
    },
    {
      skillName: "python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "git",
      fontAwesomeClassname: "fab fa-git"
    },
    {
      skillName: "docker",
      fontAwesomeClassname: "fab fa-docker"
    },
    {
      skillName: "github",
      fontAwesomeClassname: "fab fa-github"
    },
    {
      skillName: "C language",
      fontAwesomeClassname: "fab fa-cuttlefish"
    },
    {
      skillName: "C++ language",
      fontAwesomeClassname: "fas fa-code"
    },
    {
      skillName: "Mongo DB",
      fontAwesomeClassname: "fa fa-database"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "HARCOURT BUTLER TECHNICAL UNIVERSITY",
      logo: require("./assets/images/hbtu-logo.png"),
      subHeader: "Bachelor's of Technology in Computer Science and Engineering",
      duration: "July 2022 - May 2026",
      desc: " ",
      descBullets: [
       "Recognized for innovation and collaboration as GDSC Hackathon winner and national coding contest participant.",
        // "Lorem ipsum dolor sit amet, consectetur adipiscing elit"
      ]
    },
    {
      schoolName: "KENDRIYA VIDYALAYA TATANAGAR",
      logo: require("./assets/images/kv-logo.jpg"),
      subHeader: "Senior Secondary School",
      duration: "June 2020 - May 2022",
      desc: "Ranked 4 in the board examination in the school with a 90.6%",
      descBullets: ["Served as the head girl for one year and managed several technical and cultural events"]
    },
    {
      schoolName: "KENDRIYA VIDYALAYA TATANAGAR",
      logo: require("./assets/images/kv-logo.jpg"),
      subHeader: "High School",
      duration: "April 2019 - May 2020",
      desc: "Ranked 3 in the board examination in the school with a 95%",
      descBullets: ["Awarded for academic excellence in Mathematics and Science and Awarded for academic excellence in Mathematics and Science"]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend/Design", //Insert stack or technology you have experience in
      progressPercentage: "70%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Programming",
      progressPercentage: "90%"
    },
    {
      Stack: "Version Control",
      progressPercentage: "90%"
    },
    {
      Stack: "UI/UX Design", //Insert stack or technology you have experience in
      progressPercentage: "70%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Backend", //Insert stack or technology you have experience in
      progressPercentage: "50%" //Insert relative proficiency in percentage
    },
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Machine learning Intern",
      company: "arcai.engineer",
      companylogo: require("./assets/images/arcaiengineer_logo.jpeg"),
      date: "may 2025 - july 2025",
      desc: "",
      descBullets: [
        "Developed and trained ML models for real-time predictive analysis and automation, optimizing performance through hyperparameter tuning and evaluation using accuracy, F1-score, and ROC-AUC.",
        "Preprocessed large datasets and engineered features with Pandas, NumPy, and scikit-learn to improve model accuracy and reliability",
        "Built and deployed REST APIs using Flask to integrate models into production workflows, collaborating with cross-functional teams for testing and refinement in live environments."
      ]
    },
     {
      role: "Participant",
      company: "TCS Code Vita season 12",
      companylogo: require("./assets/images/tcs code vita.jpg"),
      date: "Nov 2024 - Apr 2025",
      desc: "Competitive Programming Contest",
      descBullets: [
        "Competed in TCS CodeVita Season 12, one of the largest global competitive programming contests.",
        "Achieved Global Rank 567 and advanced to the Semi-Final Round.",
        "Solved complex algorithmic challenges under strict time constraints, strengthening problem-solving skills and coding efficiency."
      ]
    },
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: false// Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Projects",
  subtitle: "SOME OF MY PERSONAL AND TEAM PROJECTS",
  projects: [
  //   // {
  //   //   image: require("./assets/images/"),
  //   //   projectName: "Tastebud",
  //   //   projectDesc: "A recipe generator and exploration tool enabling users to discover personalized recipes based on ingredients, cuisine preferences, and dietary needs.",
  //   //   footerLink: [
  //   //     {
  //   //       name: "Visit Website",
  //   //       url: ""
  //   //     }
  //     // ]
  //   },
  
    // {
    //   image: require("./assets/images/brain.jpeg"),
    //   projectName: "Tumortrack",
    //   projectDesc: "Developed a brain tumor classification system with the Xception CNN model, achieving 99.16% accuracy on MRI scans",
    //   footerLink: [
    //     {
    //       name: "Visit Website",
    //       url: ""
    //     }
    //   ]
    // },
    {
      image: require("./assets/images/expensetracker.png"),
      projectName: "Expense Traker",
      projectDesc: "Designed for 100% tracking efficiency, allowing users to monitor income and expenses with real-time insights. Implemented clutter-free deletion and optimized local storage to handle 20,000+ transactions in just 5 MB, ensuring seamless financial continuity even after browser closure.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://expense-tracker-by-sarthak.netlify.app/"
        }
      ]
    },
    {
      image: require("./assets/images/file-sharing-app.png"),
      projectName: "File-Sharing-App",
      projectDesc: "Built a secure full-stack file-sharing system with Node.js, Express.js, and MongoDB, cutting retrieval time by 50% and boosting productivity by 25% through seamless collaboration, authentication, and email-based link sharing.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://file-sharing-app-viaf.onrender.com/"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, and Some Cool Stuff that I have done !",

  achievementsCards: [
    {
      title: "CISCO DATASCIENCE",
      subtitle: "Cisco Certified Introduction to Data Science credential, demonstrating foundational skills in data analysis and machine learning.",
      image: require("./assets/images/cisco.png"),
      imageAlt: "CISCO",
      footerLink: [
        {
          name: "Certification", 
          url: "https://drive.google.com/file/d/1UBo7FFazj-P-5T3Q6lK06XLzVzz04s2H/view?usp=sharing"
        },
      ]
    },
    {
      title: "TCS CODE VITA season 12",
      subtitle: "Ranked 567 globally in TCS CodeVita Season 12, showcasing advanced competitive programming skills.",
      image: require("./assets/images/tcs code vita.jpg"),
      imageAlt: "tcs",
      footerLink: [
        {
          name: "Certification", 
          url: "https://drive.google.com/file/d/1cIexZnzYjZ40irKQgr215khj0lY51UiI/view?usp=sharing"
        },
      ]
    },
    // {
    //   title: "MICROSOFT AZURE AI-900 CERTIFICATE",
    //   subtitle: "Completed Certification from Microsoft Learn Portal and learnt the basics of AI/ML",
    //   image: require("./assets/images/ms.jfif"),
    //   imageAlt: "MS Logo",
    //   footerLink: [
    //     {
    //       name: "Certification", 
    //       url: "https://learn.microsoft.com/en-us/users/sanjanachaddha-3539/credentials/9a9707e4ed679086"
    //     },
    //   ]
    // },
    // {
    //   title: "Postman Student Expert certification",
    //   subtitle: "Completed Certification from Postman Academy and learnt the basics of API's",
    //   image: require("./assets/images/postman.jfif"),
    //   imageAlt: "Postman Logo",
    //   footerLink: [
    //     {
    //       name: "Certification", 
    //       url: "https://drive.google.com/file/d/1jlbg0sAoMxux6_nv9lM5uPQ1PrF9lR55/view?usp=sharing"
    //     },
    //   ]
    // },
    // {
    //   title: "Code'N'Tech Coding competition",
    //   subtitle: "Secured 1st runner up position out of 1000+ participants",
    //   image: require("./assets/images/codentech.png"),
    //   imageAlt: "Code'N'tech Logo",
    //   footerLink: [
    //     {
    //       name: "Certification", 
    //       url: "https://drive.google.com/file/d/1Po1jkqxPr4alKiVBoaOjvRHcSQM-rCP_/view?usp=share_link"
    //     },
    //   ]
    // },
    // {
    //   title: "TechNova'22 Hackathon",
    //   subtitle: "Contributed in a project named menses(about periods poverty) and Secured 1st runner up position",
    //   image: require("./assets/images/technova.png"),
    //   imageAlt: "TechNova Logo",
    //   footerLink: [
    //     {
    //       name: "Certification", 
    //       url: "https://drive.google.com/file/d/12sBSdkxwxmlTccsc2ALA9dGSrKCyZ502/view?usp=sharing"
    //     },
    //   ]
    // },
    // {
    //   title: "#include<her> 1.0 ideathon",
    //   subtitle: "Secured 2nd runner up position in the ideathon organised in collaboartion with Reskilll and Microsoft Azure",
    //   image: require("./assets/images/azure.jpg"),
    //   imageAlt: "#Include<her> Logo",
    //   footerLink: [
    //     {
    //       name: "Certification", 
    //       url: "https://drive.google.com/file/d/1vPivLnAhtH94aqomVL-Clx5QFzhl82hp/view?usp=sharing"
    //     },
    //   ]
    // },  
    // {
    //   title: "Microsoft Learn Student Ambassador",
    //   subtitle: "Selected as MLSA in a global community of technology enthusiasts",
    //   image: require("./assets/images/mlsa.jpg"),
    //   imageAlt: "MLSA Logo",
    //   footerLink: [
    //     {
    //       name: "Certification", 
    //       url: "https://drive.google.com/file/d/1SdVC5tZyugAXCh9jPFIMVa-2falFpb3Q/view?usp=sharing"
    //     },
    //   ]
    // },
    // {
    //   title: "GeeksforGeeks x BV Chapter Lead",
    //   subtitle: "Selected as the Chapter Lead of GeeksForGeeks student chapter of my college",
    //   image: require("./assets/images/gfglogo.jpg"),
    //   imageAlt: "#Include<her> Logo",
    //   footerLink: [
    //     {
    //       name: "Certification", 
    //       url: "https://drive.google.com/file/d/1H25CzED_wDXntUNeMKWpSoXsaYAmbAmv/view?usp=sharing"
    //     },
    //   ]
    // }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "false", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "",
      title: "",
      description:
        " "
    },
    
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),
  talks: [
    {
      title: "Git and GitHub Workshop",
      subtitle: "",
      slides_url: "",
      event_url: ""
    },
  ],
  display: false// Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    " "
  ],
  display: false // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  // number: "+91 ",
     email_address: "sanjanashukla6203@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable
};
