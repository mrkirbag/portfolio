export interface Project {
    id: string;
    image: string;
    technologies: string[];
    github: string;
    link: string;
}

export const projectsData: Project[] = [
    {
        id: "deportesjr",
        image: "/assets/projects/deportesjr.png",
        technologies: ["TypeScript", "Wallets", "WS Realtime", "React"],
        github: "https://github.com/mrkirbag/",
        link: "https://winningbetssport.com/login"
    },
    {
        id: "camintachira",
        image: "/assets/projects/camintachira.png",
        technologies: ["CMS", "AWS3", "Astro", "React"],
        github: "https://github.com/mrkirbag/",
        link: "https://camintachira.com"
    },
    {
        id: "cinemagamer",
        image: "/assets/projects/cinemagamer.png",
        technologies: ["CMS", "Node.js", "UI/UX", "React"],
        github: "https://github.com/mrkirbag/",
        link: "https://cinemagamer.com"
    },
    {
        id: "deliciouscomandas",
        image: "/assets/projects/deliciouscomandas.png",
        technologies: ["AdminDashboard", "TanStack", "React", "WhatsApp Sales"],
        github: "https://github.com/mrkirbag/",
        link: "https://delicious-burgerssc.netlify.app/login"
    },
    {
        id: "sistema-medico",
        image: "/assets/projects/sistema-medico.png",
        technologies: ["Astro", "TypeScript", "R2", "SQLite"],
        github: "https://github.com/mrkirbag/",
        link: "https://dra-valentina-benavides.netlify.app/login"
    },
    {
        id: "joselinaremax",
        image: "/assets/projects/joselinaremax.png",
        technologies: ["Astro", "Gsap", "SEO"],
        github: "https://github.com/mrkirbag/",
        link: "https://joselinaparraremax.com/"
    }
];