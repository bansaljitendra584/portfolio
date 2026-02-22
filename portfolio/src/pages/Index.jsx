import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import Ranknest  from '../assets/Ranknest.png'
import Portfolio from '../assets/portfolio.png'
import Devcraft from '../assets/devcraft.png'

import {
    Github,
    Linkedin,
    Mail,
    Phone,
    MapPin,
    ExternalLink,
    Download,
    Code2,
    Database,
    Globe,
    Smartphone,
    Server,
    Cpu,
    Menu,
    X,
    ChevronDown,
} from "lucide-react";
import '../index.css'
import '../App.css'

const Index = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    const [isLoaded, setIsLoaded] = useState(false);
    const [visibleSections, setVisibleSections] = useState(new Set());

    // Smooth scroll to section
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
        setIsMenuOpen(false);
    };

    // Initialize loading state
    useEffect(() => {
        const timer = setTimeout(() => setIsLoaded(true), 100);
        return () => clearTimeout(timer);
    }, []);

    // Update active section and handle scroll animations
    useEffect(() => {
        const handleScroll = () => {
            const sections = [
                "home",
                "about",
                "services",
                "projects",
                "skills",
                "contact",
            ];
            const scrollPosition = window.scrollY + 100;

            // Update active section
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const { offsetTop, offsetHeight } = element;
                    if (
                        scrollPosition >= offsetTop &&
                        scrollPosition < offsetTop + offsetHeight
                    ) {
                        setActiveSection(section);
                        break;
                    }
                }
            }

            // Handle section visibility for animations
            setVisibleSections((prevVisibleSections) => {
                const newVisibleSections = new Set(prevVisibleSections);
                sections.forEach((section) => {
                    const element = document.getElementById(section);
                    if (element) {
                        const rect = element.getBoundingClientRect();
                        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
                        if (isVisible) {
                            newVisibleSections.add(section);
                        }
                    }
                });

                // Only update if there are actual changes
                if (
                    newVisibleSections.size !== prevVisibleSections.size ||
                    [...newVisibleSections].some(
                        (section) => !prevVisibleSections.has(section),
                    )
                ) {
                    return newVisibleSections;
                }
                return prevVisibleSections;
            });
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll(); // Initial check
        return () => window.removeEventListener("scroll", handleScroll);
    }, []); 

    const skills = [
        { name: "Html", level: 90 },
        { name: "CSS3", level: 85 },
        { name: "Tailwind Css", level: 85 },
        { name: "JavaScript", level: 95 },
        { name: "TypeScript", level: 50 },
        { name: "React", level: 95 },
        { name: "React Native", level: 85 },
        { name: "Node.js", level: 90 },
        { name: "Java", level: 70 },
        { name: "PostgreSQL", level: 65 },
        { name: "MongoDB", level: 80 },
        { name: "Docker", level: 75 },
    ];

    const projects = [
        {
            title: "Ranknest",
            description:
                "Stay ahead with real-time, department-wise academic rankings, personal dashboards.",
            image: Ranknest ,
            tech: ["React", "Chart.js", "Node.js", "Express.js", "MongoDb"],
            github: "#",
            live: "https://ranknest1.vercel.app",
        },
        {
            title: "Devcraft Website",
            description:
                "DevCraft is a digital web agency specializing in web development, app development, and innovative digital solutions.",
            image:Devcraft,
            tech: ["React", "TypeScript", "Tailwind", "Framer Motion"],
            github: "#",
            live: "https://devcraft1.vercel.app/",
        },
    ];

    const services = [
        {
            icon: <Globe className="w-8 h-8" />,
            title: "Web Development",
            description:
                "Custom web applications built with modern frameworks like React.",
        },
        {
            icon: <Smartphone className="w-8 h-8" />,
            title: "Mobile Development",
            description:
                "Cross-platform mobile apps using React Native  for iOS and Android.",
        },
        {
            icon: <Server className="w-8 h-8" />,
            title: "Backend Development",
            description:
                "Scalable server-side solutions with Node.js, and cloud services.",
        },
        {
            icon: <Database className="w-8 h-8" />,
            title: "Database Design",
            description:
                "Efficient database architecture and optimization for both SQL and NoSQL systems.",
        },
        {
            icon: <Code2 className="w-8 h-8" />,
            title: "API Development",
            description:
                "RESTful and GraphQL APIs with proper authentication and documentation.",
        },
        {
            icon: <Cpu className="w-8 h-8" />,
            title: "DevOps & Deployment",
            description:
                "CI/CD pipelines, containerization, and cloud deployment strategies.",
        },
    ];

    return (
        <div className="min-h-screen w-full">
            {/* Navigation */}
            <nav
                className={`fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-[#b0aeae] transition-all duration-500 ${isLoaded ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}
            >
                <div className="w-full px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex items-center justify-between h-16">
                            <div className="flex-shrink-0">
                                <span className="text-2xl font-bold text-primary hover:scale-105 transition-transform duration-300 cursor-pointer">
                                    JB
                                </span>
                            </div>

                            {/* Desktop Navigation */}
                            <div className="hidden md:block">
                                <div className="ml-10 flex items-baseline space-x-4">
                                    {['home', 'about', 'services', 'projects', 'skills', 'contact'].map((section, index) => (
                                        <button
                                            key={section}
                                            onClick={() => scrollToSection(section)}
                                            className={`px-3 py-2 rounded-md text-sm cursor-pointer font-medium transition-all duration-300 hover:scale-105 hover:-translate-y-1 transform ${activeSection === section ? 'text-primary bg-accent shadow-lg' : 'text-muted-foreground hover:text-primary hover:bg-accent'}`}
                                            style={{
                                                animationDelay: `${index * 100}ms`,
                                                animation: isLoaded ? 'fadeInDown 0.6s ease-out both' : 'none',
                                            }}
                                        >
                                            {section.charAt(0).toUpperCase() + section.slice(1)}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Mobile menu button */}
                            <div className="md:hidden">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                                    className="hover:scale-110 transition-transform duration-200"
                                >
                                    {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden fixed inset-0 top-16 z-40 bg-black text-white animate-slideDown">
                        <div className="flex flex-col min-h-screen justify-between bg-black">
                            {/* Menu Items */}
                            <div className="space-y-8 pt-8 text-center bg-black">
                                {[
                                    { key: 'Home', label: 'HOME' },
                                    { key: 'about', label: 'ABOUT' },
                                    { key: 'services', label: 'SERVICES' },
                                    { key: 'projects', label: 'PROJECTS' },
                                    { key: 'skills', label: 'SKILLS' },
                                    { key: 'contact', label: 'CONTACT' },
                                ].map((item, index) => (
                                    <button
                                        key={item.key}
                                        onClick={() => scrollToSection(item.key)}
                                        className={`block w-full  text-2xl text-center font-semibold tracking-wide transition-all duration-300 ${activeSection === item.key
                                            ? 'text-white underline underline-offset-8'
                                            : 'text-gray-300 hover:text-white'
                                            }`}
                                        style={{
                                            animationDelay: `${index * 100}ms`,
                                            animation: 'fadeInUp 0.6s ease-out both',
                                        }}
                                    >
                                        {item.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

            </nav>

            {/* Hero Section */}
            <section
                id="home"
                className="pt-16 min-h-screen flex items-center text-center justify-center relative overflow-hidden w-full"
            >
                <div className="absolute inset-0 -z-10">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-float"></div>
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float-delay"></div>
                </div>
                <div className="w-full px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto">
                        <div
                            className={`max-w-4xl mx-auto transition-all flex flex-col items-center duration-1000 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                        >
                            <h1
                                className={`text-4xl md:text-6xl text-center lg:text-7xl font-bold mb-6 leading-tight transition-all duration-1000 delay-300 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                            >
                                Hi, I'm{' '}
                                <span className="text-black bg-gradient-to-r from-primary to-primary/80 bg-clip-te animate-gradient">
                                    Jitendra Bansal
                                </span>
                            </h1>
                            <h2
                                className={`text-xl md:text-2xl lg:text-3xl text-muted-foreground mb-8 transition-all duration-1000 delay-500 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                            >
                                Full-Stack Software Developer
                            </h2>
                            <p
                                className={`text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed transition-all duration-1000 delay-700 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                            >
                                I create exceptional digital experiences through clean code, modern technologies, and user-centered design. Let's build something amazing together.
                            </p>
                            <div
                                className={`flex flex-col sm:flex-row gap-4 justify-center mb-16 transition-all duration-1000 delay-900 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                            >
                                <Button
                                    size="lg"
                                    onClick={() => scrollToSection('projects')}
                                    className="text-lg px-8 py-4 group bg-black text-white cursor-pointer hover:scale-105 hover:shadow-lg transition-all duration-300"
                                >
                                    <span className="group-hover:animate-pulse">View My Work</span>
                                </Button>
                                <Button
                                    variant="outline"
                                    size="lg"
                                    onClick={() => scrollToSection('contact')}
                                    className="text-lg px-8 py-4 group cursor-pointer hover:scale-105 hover:shadow-lg transition-all duration-300"
                                >
                                    <span className="group-hover:animate-pulse">Get In Touch</span>
                                </Button>
                            </div>
                            <div
                                className={`flex justify-center space-x-6 transition-all duration-1000 delay-1100 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                            >
                                <a
                                    href="https://github.com/Jbansal2"
                                    className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                                >
                                    <Github className="w-6 h-6" />
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/jitendra-bansal-/"
                                    className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                                >
                                    <Linkedin className="w-6 h-6" />
                                </a>
                                <a
                                    href="mailto:jitendrabansal0300@gmail.com"

                                    className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                                >
                                    <Mail className="w-6 h-6" />
                                </a>
                            </div>
                        </div>
                        <div
                            className={`mt-16 transition-all duration-1000 delay-1300 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                        >
                            <ChevronDown
                                className="w-8 h-8 mx-auto text-muted-foreground animate-bounce cursor-pointer hover:text-primary transition-colors duration-300"
                                onClick={() => scrollToSection('about')}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="w-full bg-[#FBFBFB] py-20">
                <div className="w-full px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto">
                        <div
                            className={`text-center mb-16 transition-all duration-1000 ${visibleSections.has('about') ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                        >
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
                            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                                Passionate about creating innovative solutions and bringing ideas to life through code
                            </p>
                        </div>
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div
                                className={`transition-all duration-1000 delay-300 ${visibleSections.has('about') ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}
                            >
                                <h3 className="text-2xl font-semibold mb-6">My Journey</h3>
                                <p className="text-muted-foreground mb-6 leading-relaxed">
                                    A Developer who loves to build things from scratch and give them life or add some features to outdated or existing applications and make them shine again, focused on creating cutting-edge, elegant, and accessible user experiences.
                                </p>
                                <p>
                                    A Computer Engineering graduate, I've started my journey back in 2022, When I started learning and exploring Javascript and HTML/CSS. My initial focus was on Javascript, Later I moved forward to explore Javascript frameworks.
                                </p>
                                <p className="text-muted-foreground mb-8 leading-relaxed">
                                    Driven to become a well-rounded Full-Stack developer, I extended my expertise to include backend technologies. Integrating frontend with Node.js, Express, and MongoDB.
                                </p>
                                <Button
                                    className="mb-4 group hover:scale-105 bg-black cursor-pointer text-white transition-all duration-300"
                                    size="lg"
                                >
                                    <Download className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                                    Download Resume
                                </Button>
                            </div>
                            <div
                                className={`grid grid-cols-2 gap-6 transition-all duration-1000 delay-500 ${visibleSections.has('about') ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}
                            >
                                {[
                                    { number: '10+', label: 'Projects Completed' },
                                    { number: '1+', label: 'Years Experience' },
                                    { number: '10+', label: 'Technologies' },
                                ].map((stat, index) => (
                                    <Card
                                        key={index}
                                        className="group hover:scale-105 hover:shadow-lg bg-white border-[#FBFBFB] cursor-pointer transition-all duration-300"
                                    >
                                        <CardContent className="p-6 text-center">
                                            <h4 className="text-3xl font-bold text-primary mb-2 group-hover:animate-pulse">
                                                {stat.number}
                                            </h4>
                                            <p className="text-muted-foreground">{stat.label}</p>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section id="services" className="py-20 w-full">
                <div className="w-full px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto">
                        <div
                            className={`text-center mb-16 transition-all duration-1000 ${visibleSections.has('services') ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                        >
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">Services</h2>
                            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                                Comprehensive software development services to bring your ideas to life
                            </p>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {services.map((service, index) => (
                                <Card
                                    key={index}
                                    className={`p-6 hover:shadow-lg hover:scale-105 bg-white border-[#FBFBFB] hover:-translate-y-2 transition-all duration-500 group cursor-pointer ${visibleSections.has('services') ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                                    style={{ transitionDelay: `${index * 100}ms` }}
                                >
                                    <CardContent className="p-0">
                                        <div className="text-primary mb-4 group-hover:scale-110 group-hover:text-primary/80 transition-all duration-300">
                                            {service.icon}
                                        </div>
                                        <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                                            {service.title}
                                        </h3>
                                        <p className="text-muted-foreground leading-relaxed">
                                            {service.description}
                                        </p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Projects Section */}
            <section id="projects" className="py-20 bg-[#FBFBFB] w-full">
                <div className="w-full px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto">
                        <div
                            className={`text-center mb-16 transition-all duration-1000 ${visibleSections.has('projects') ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                        >
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
                            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                                A showcase of my recent work and technical expertise
                            </p>
                        </div>
                        <div className="grid md:grid-cols-2 gap-8">
                            {projects.map((project, index) => (
                                <Card
                                    key={index}
                                    className={`overflow-hidden border-none bg-white cursor-pointer hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 group ${visibleSections.has('projects') ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                                    style={{ transitionDelay: `${index * 200}ms` }}
                                >
                                    <div className="aspect-video bg-muted flex items-center justify-center overflow-hidden">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                    </div>
                                    <CardContent className="p-6">
                                        <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                                            {project.title}
                                        </h3>
                                        <p className="text-muted-foreground mb-4 leading-relaxed">
                                            {project.description}
                                        </p>
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            {project.tech.map((tech, techIndex) => (
                                                <Badge
                                                    key={techIndex}
                                                    variant="secondary"
                                                    className="hover:bg-primary bg-[#FBFBFB] hover:text-primary-foreground transition-colors duration-200"
                                                >
                                                    {tech}
                                                </Badge>
                                            ))}
                                        </div>
                                        <div className="flex gap-4">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                asChild
                                                className="group/btn hover:scale-105 transition-transform duration-200"
                                            >
                                                <a href={project.github} target="_blank" rel="noopener noreferrer">
                                                    <Github className="w-4 h-4 mr-2 group-hover/btn:rotate-180 transition-transform duration-300" />
                                                    Code
                                                </a>
                                            </Button>
                                            <Button
                                                size="sm"
                                                asChild
                                                className="group/btn hover:scale-105 bg-black text-white cursor-pointer transition-transform duration-200"
                                            >
                                                <a href={project.live} target="_blank" rel="noopener noreferrer">
                                                    <ExternalLink className="w-4 h-4 mr-2 group-hover/btn:rotate-45 transition-transform duration-300" />
                                                    Live Demo
                                                </a>
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                        <div
                            className={`text-center mt-12 transition-all duration-1000 delay-800 ${visibleSections.has('projects') ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                        >
                            <Button
                                size="lg"
                                asChild
                                className="group hover:scale-105 bg-black text-white cursor-pointer hover:shadow-lg transition-all duration-300"
                            >
                                <Link to="/projects">
                                    <span className="group-hover:animate-pulse">See More Projects</span>
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Skills Section */}
            <section id="skills" className="py-20 w-full">
                <div className="w-full px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto">
                        <div
                            className={`text-center mb-16 transition-all duration-1000 ${visibleSections.has('skills') ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                        >
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">Skills & Technologies</h2>
                            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                                My technical expertise and proficiency across various technologies
                            </p>
                        </div>
                        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                            {skills.map((skill, index) => (
                                <div
                                    key={index}
                                    className={`space-y-2 transition-all duration-1000 ${visibleSections.has('skills') ? 'translate-x-0 opacity-100' : index % 2 === 0 ? '-translate-x-10 opacity-0' : 'translate-x-10 opacity-0'}`}
                                    style={{ transitionDelay: `${index * 100}ms` }}
                                >
                                    <div className="flex justify-between">
                                        <span className="font-medium">{skill.name}</span>
                                        <span className="text-muted-foreground">{skill.level}%</span>
                                    </div>
                                    <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                                        <div
                                            className={`bg-primary h-2 rounded-full bg-black transition-all duration-2000 ease-out ${visibleSections.has('skills') ? '' : 'w-0'}`}
                                            style={{
                                                width: visibleSections.has('skills') ? `${skill.level}%` : '0%',
                                                transitionDelay: `${index * 100 + 300}ms`,
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-20 bg-[#FBFBFB] bg-muted/30 w-full">
                <div className="w-full px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto">
                        <div
                            className={`text-center mb-16 transition-all duration-1000 ${visibleSections.has('contact') ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                        >
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
                            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                                Ready to start your next project? Let's discuss how we can work together
                            </p>
                        </div>
                        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
                            <div
                                className={`transition-all duration-1000 delay-300 ${visibleSections.has('contact') ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}
                            >
                                <h3 className="text-2xl text-left font-semibold mb-6">Let's Connect</h3>
                                <p className="text-muted-foreground mb-8 text-left leading-relaxed">
                                    I'm always interested in new opportunities and exciting projects. Whether you have a question or just want to say hi, feel free to reach out!
                                </p>
                                <div className="space-y-4">
                                    <div className="flex items-center space-x-4 group hover:scale-105 transition-transform duration-200">
                                        <Mail className="w-5 h-5 text-primary group-hover:animate-bounce" />
                                        <span>jitendrabansal0300@gmail.com</span>
                                    </div>
                                    <div className="flex items-center space-x-4 group hover:scale-105 transition-transform duration-200">
                                        <MapPin className="w-5 h-5 text-primary group-hover:animate-bounce" />
                                        <span>Greater Noida , India</span>
                                    </div>
                                </div>
                                <div className="flex space-x-6 mt-8">
                                    <a
                                        href="https://github.com/Jbansal2"
                                        className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                                    >
                                        <Github className="w-6 h-6" />
                                    </a>
                                    <a
                                        href="https://www.linkedin.com/in/jitendra-bansal-/"
                                        className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                                    >
                                        <Linkedin className="w-6 h-6" />
                                    </a>
                                    <a
                                        href="mailto:jitendrabansal0300@gmail.com"
                                        className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                                    >
                                        <Mail className="w-6 h-6" />
                                    </a>
                                </div>
                            </div>
                           
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 border-t border-border w-full">
                <div className="w-full px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto text-center text-muted-foreground animate-fade-in">
                        <p>© 2025 Jitendra Bansal. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Index;