import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import Ranknest from '../assets/Ranknest.png'
import Portfolio from '../assets/portfolio.png'
import Digital from '../assets/digital.png'
import Fitness from '../assets/fitness.png'
import Backend from '../assets/backend.png'
import Admin from '../assets/admin.png'
import DevCraft from '../assets/devcraft.png'
import Ride from '../assets/Ride.png'
import App from '../assets/app.png'
import Cineverse from '../assets/cineverse.png'
import PlayBolt from '../assets/play.png'

import {
    Github,
    ExternalLink,
    ArrowLeft,
    Filter,
    Search,
    Star,
} from "lucide-react";

const Projects = () => {
    const [filter, setFilter] = useState("all");
    const [visibleProjects, setVisibleProjects] = useState(6);
    const [searchTerm, setSearchTerm] = useState("");

    const allProjects = [
        {
            title: "Ranknest",
            description:
                "Stay ahead with real-time, department-wise academic rankings, personal dashboards.",
            image: Ranknest,
            tech: ["React", "Chart.js", "Node.js", "Express.js", "MongoDb"],
            github: "https://github.com/Jbansal2/Ranknest",
            live: "https://www.ranknest.in",
            featured: true,
            category: "fullstack",
            status: "completed",
        },
        {
            title: "Cineverse",
            description:
                "CINEVERSE is a sleek, responsive web application that lets users explore detailed information about movies and TV shows. Powered by the TMDB API, it offers trending content, cast details, trailers, genres, search functionality, and more — all in one intuitive interface.",
            image: Cineverse ,
            tech: ["React", "Tmdb"],
            github: "https://github.com/Jbansal2/CINEVERSE",
            live: "https://cineverse2.vercel.app",
            featured: true,
            category: "frontend",
            status: "completed",
        },
        {
            title: "PlayBolt",
            description:
                "A modern, responsive gaming website that showcases free-to-play games with advanced filtering, search functionality, and beautiful UI.",
            image: PlayBolt ,
            tech: ["React", "Free-To-Play Api"],
            github: "https://github.com/Jbansal2/PlayBolt",
            live: "https://playbolt.vercel.app",
            featured: true,
            category: "frontend",
            status: "completed",
        },
        {
            title: "Portfolio Website",
            description:
                "Responsive portfolio website built with modern web technologies, featuring smooth animations and optimized performance.",
            image: Portfolio,
            tech: ["React", "TypeScript", "Tailwind", "Framer Motion"],
            github: "#",
            live: "https://jitendrabansal.vercel.app",
            featured: true,
            category: "frontend",
            status: "completed",
        },
        {
            title: "DevCraft",
            description:
                "DevCraft is a digital web agency specializing in web development, app development, and innovative digital solutions.",
            image: DevCraft,
            tech: ["React", "Typescript", "Tailwind css", "Framer Motion"],
            github: "https://github.com/Jbansal2",
            live: "https://devcraft1.vercel.app",
            featured: true,
            category: "frontend",
            status: "completed",
        },
        {
            title: "RideBook",
            description:
                "RideBook is a ride booking platform that connects passengers with drivers efficiently.We offer low commission rates to support our drivers and make rides more affordable.",
            image: Ride,
            tech: ["React", "Express.js", "Node.js", "mongoDB", "Ola Api", "Redis", "Context Api"],
            github: "https://github.com/Jbansal2",
            live: "https://ridebook1.vercel.app/",
            featured: false,
            category: "fullstack",
            status: "completed",
        },

        {
            title: "Real Estate Listing Website",
            description:
                "Mobile and web application for real estate listings with advanced search filters, map integration, virtual tours, mortgage calculator, and agent contact system.",
            image: Backend,
            tech: ["Node.js", "MongoDB", "JWT", "REDIS", "EXPRESS.JS"],
            github: "https://github.com/Jbansal2/property-listing",
            live: "https://propertylisting1.vercel.app/",
            featured: false,
            category: "Backend",
            status: "completed",
        },
        {
            title: "RideAdmin Management System",
            description:
                "Enterprise RideAdmin management solution with Rides Handling, Emergency alerts, Customer/Drivers management, reporting dashboard, and multi-location support.",
            image: Admin,
            tech: ["React", "Python", "Django", "Node.js", "Redis", "MongoDB", "Ola Maps"],
            github: "#",
            live: "#",
            featured: false,
            category: "fullstack",
            status: "upcoming",
        },
        {
            title: "RideEasy/RideBook",
            description:
                "Ride Easy and RideBook are smart ride booking apps available for both Android and iOS.Book rides quickly, travel comfortably, and enjoy an easy-to-use experience anytime, anywhere.",
            image: App,
            tech: ["React Native", "Node.js", "Express.js", "MongoSDB", "Redis", "Context Api", "Ola Maps"],
            github: "#",
            live: "#",
            featured: false,
            category: "mobile",
            status: "upcoming",
        },

    ];

    const categories = [
        { value: "all", label: "All Projects" },
        { value: "featured", label: "Featured" },
        { value: "completed", label: "Completed" },
        { value: "upcoming", label: "Upcoming" },
        { value: "frontend", label: "Frontend" },
        { value: "fullstack", label: "Full-Stack" },
        { value: "mobile", label: "Mobile" },
    ];

    const filteredProjects = allProjects.filter((project) => {
        const matchesFilter =
            filter === "all" ||
            (filter === "featured" && project.featured) ||
            (filter === "completed" && project.status === "completed") ||
            (filter === "upcoming" && project.status === "upcoming") ||
            project.category === filter;

        const matchesSearch =
            project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            project.tech.some((tech) =>
                tech.toLowerCase().includes(searchTerm.toLowerCase()),
            );

        return matchesFilter && matchesSearch;
    });

    const displayedProjects = filteredProjects.slice(0, visibleProjects);

    useEffect(() => {
        // Reset visible projects when filter changes
        setVisibleProjects(6);
    }, [filter, searchTerm]);

    return (
        <div className="min-h-screen bg-background text-foreground">
            {/* Animated Header */}
            <header className="relative py-16 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/20"></div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="animate-slide-up">
                        <Button variant="ghost" asChild className="mb-6 group">
                            <Link to="/" className="flex items-left gap-2">
                                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                                Back to Home
                            </Link>
                        </Button>
                        <div className="text-center max-w-4xl mx-auto">
                            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up">
                                My <span className="text-primary">Projects</span>
                            </h1>
                            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
                                A comprehensive collection of my work showcasing various
                                technologies, methodologies, and problem-solving approaches
                                across different domains.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up animation-delay-400">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <input
                                        type="text"
                                        placeholder="Search projects..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="pl-10 pr-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring w-64"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Filter Tabs */}
            <section className="py-8 border-b border-border">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap justify-center gap-2 animate-fade-in">
                        {categories.map((category) => (
                            <Button
                                key={category.value}
                                variant={filter === category.value ? "default" : "outline"}
                                onClick={() => setFilter(category.value)}
                                className="transition-all duration-300 hover:scale-105"
                            >
                                <Filter className="w-4 h-4 mr-2" />
                                {category.label}
                            </Button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Projects Grid */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {displayedProjects.length === 0 ? (
                        <div className="text-center py-16 animate-fade-in">
                            <h3 className="text-2xl font-semibold mb-4">No projects found</h3>
                            <p className="text-muted-foreground">
                                Try adjusting your search or filter criteria.
                            </p>
                        </div>
                    ) : (
                        <>
                            <div className="grid md:grid-cols-2 gap-6">
                                {displayedProjects.map((project, index) => (
                                    <Card
                                        key={index}
                                        className="group overflow-hidden hover:shadow-2xl border-[#FBFBFB] bg-white transition-all duration-500 hover:-translate-y-2 animate-slide-up border-2 hover:border-primary/20"
                                        style={{ animationDelay: `${index * 100}ms` }}
                                    >
                                        <div className="relative overflow-hidden">
                                            <div className="aspect-video bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center relative overflow-hidden">
                                                <img
                                                    src={project.image}
                                                    alt={project.title}
                                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                                />
                                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                                                {project.featured && (
                                                    <div className="absolute top-4 right-4">
                                                        <Badge className="bg-primary text-primary-foreground flex items-center gap-1">
                                                            <Star className="w-3 h-3" />
                                                            Featured
                                                        </Badge>
                                                    </div>
                                                )}
                                                {project.status === "upcoming" && (
                                                    <div className="absolute top-4 left-4">
                                                        <Badge
                                                            variant="secondary"
                                                            className="animate-pulse"
                                                        >
                                                            Upcoming
                                                        </Badge>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        <CardContent className="p-6">
                                            <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                                                {project.title}
                                            </h3>
                                            <p className="text-muted-foreground text-sm mb-4 leading-relaxed line-clamp-3">
                                                {project.description}
                                            </p>
                                            <div className="flex flex-wrap gap-1 mb-4">
                                                {project.tech.slice(0, 4).map((tech, techIndex) => (
                                                    <Badge
                                                        key={techIndex}
                                                        variant="outline"
                                                        className="text-xs hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
                                                    >
                                                        {tech}
                                                    </Badge>
                                                ))}
                                                {project.tech.length > 4 && (
                                                    <Badge variant="outline" className="text-xs">
                                                        +{project.tech.length - 4}
                                                    </Badge>
                                                )}
                                            </div>
                                            <div className="flex gap-2">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    asChild
                                                    className="flex-1 group/btn hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                                                >
                                                    <a
                                                        href={project.github}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    >
                                                        <Github className="w-3 h-3 mr-1 group-hover/btn:animate-spin" />
                                                        Code
                                                    </a>
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    asChild
                                                    className="flex-1 group/btn bg-black text-white cursor-pointer hover:scale-105 transition-transform duration-200"
                                                >
                                                    <a
                                                        href={project.live}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    >
                                                        <ExternalLink className="w-3 h-3 mr-1 group-hover/btn:rotate-45 transition-transform duration-200" />
                                                        Demo
                                                    </a>
                                                </Button>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>

                            {/* Load More Button */}
                            {visibleProjects < filteredProjects.length && (
                                <div className="text-center mt-12 animate-fade-in">
                                    <Button
                                        size="lg"
                                        onClick={() => setVisibleProjects((prev) => prev + 6)}
                                        className="group hover:scale-105 bg-black text-white cursor-pointer transition-all duration-200"
                                    >
                                        Load More Projects
                                        <ArrowLeft className="w-4 h-4 ml-2 rotate-180 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-muted/30 bg-[#FBFBFB] ">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { label: "Total Projects", value: allProjects.length },
                            { label: "Technologies", value: "15+" },
                            {
                                label: "Completed",
                                value: allProjects.filter((p) => p.status === "completed")
                                    .length,
                            },
                            {
                                label: "In Progress",
                                value: allProjects.filter((p) => p.status === "in-progress")
                                    .length,
                            },
                        ].map((stat, index) => (
                            <div
                                key={index}
                                className="animate-fade-in-up hover:scale-105 transition-transform duration-200"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                                    {stat.value}
                                </div>
                                <div className="text-muted-foreground">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="animate-fade-in-up">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Ready to Build Something Amazing?
                        </h2>
                        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                            I'm always excited about new challenges and opportunities to
                            create innovative solutions. Let's discuss your next project!
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button
                                size="lg"
                                asChild
                                className="group hover:scale-105 bg-black text-white cursor-pointer transition-all duration-200"
                            >
                                <Link to="/#contact">
                                    Get In Touch
                                    <ExternalLink className="w-4 h-4 ml-2 group-hover:rotate-45 transition-transform" />
                                </Link>
                            </Button>
                            <Button
                                variant="outline"
                                size="lg"
                                asChild
                                className="group hover:scale-105 transition-all duration-200"
                            >
                                <Link to="/">
                                    <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                                    Back to Home
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 border-t border-[#b0aeae]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center text-muted-foreground animate-fade-in">
                        <p>&copy; 2025 Jitendra Bansal. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Projects;