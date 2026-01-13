import BookCourierPhoto from "../assets/BookCourier.png";
import StudyMatePhoto from "../assets/StudyMate.png";
import WarmPawPhoto from "../assets/Warmpaw.png";
import MobileAppPhoto from "../assets/MobileApp.png";
import TicketingPhoto from "../assets/Ticketing.png";

export const PROJECTS = [
  {
    id: 1,
    name: "BookCourier – Library-to-Home Delivery System",
    description:
      "BookCourier is a full-stack library delivery management platform designed to bridge the gap between readers and libraries. It enables students, researchers, and book lovers to request book pickups or home deliveries, making knowledge accessible without the need for physical travel.",
    image: BookCourierPhoto,
    technologies: [
      "React",
      "Node.js",
      "MongoDB",
      "Firebase",
      "Express.js",
      "Tailwind CSS",
    ],
    liveLink: "https://book-courier-a11.netlify.app/",
    githubLink: "https://github.com/Irfan-Rakib/BookCourier-Client",
    featured: true,
  },
  {
    id: 2,
    name: "StudyMate- Unlock your learning potential",
    description:
      "StudyMate is a MERN Stack web platform designed to **revolutionize student collaboration** by making it easy to find and connect with the perfect study partners.",
    image: StudyMatePhoto,
    technologies: [
      "React",
      "Firebase",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    liveLink: "https://studymate-a10.netlify.app/",
    githubLink: "https://github.com/Irfan-Rakib/StudyMate-Client",
    featured: true,
  },
  {
    id: 3,
    name: "WarmPaws – Pet Care in Winter",
    description:
      "WarmPaws is a cozy winter companion platform designed for pet owners to ensure their furry friends stay warm, safe, and healthy during the cold season.Users can explore local pet care services, winter pet clothing, grooming options, and expert tips — all in one friendly and modern interface.",
    image: WarmPawPhoto,
    technologies: ["React", "Node.js", "Firebase", "Tailwind CSS"],
    liveLink: "https://warmpaws-pet-care-a9.netlify.app/",
    githubLink: "#",
    featured: true,
  },
  {
    id: 4,
    name: "Applications Dashboard",
    description:
      "A modern React-based web application showcasing all the apps developed by the team. Built with **React**, **Tailwind CSS**, **DaisyUI**, and enhanced with interactive charts, icons, notifications, and responsive UI.",
    image: MobileAppPhoto,
    technologies: ["React", "Node.js", "Tailwind CSS", "DaisyUI"],
    liveLink: "https://react-hero-app-a8.netlify.app/",
    githubLink: "#",
    featured: false,
  },
  {
    id: 5,
    name: "CS - Ticket System",
    description:
      "CS – Ticket System is a modern and intuitive platform that helps teams manage customer requests. Track tickets, monitor tasks, and ensure timely resolution with clear status and priority indicators, improving productivity and service through a simple, user-friendly interface.",
    image: TicketingPhoto,
    technologies: ["React", "Node.js", "Tailwind CSS"],
    liveLink: "https://cs-ticket-system-irfan.netlify.app/",
    githubLink: "#",
    featured: false,
  },
  {
    id: 6,
    name: "Blog Platform",
    description:
      "Content management system and blogging platform with rich text editor, markdown support, SEO optimization, and comment system. Features include drafts, scheduled publishing, multiple authors, categories, tags, and search functionality.",
    image:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=500&h=300&fit=crop",
    technologies: ["Next.js", "Tailwind CSS"],
    liveLink: "https://blog-platform.vercel.app",
    githubLink: "#",
    featured: false,
  },
];
