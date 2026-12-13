import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, EffectCards, Pagination, Navigation } from 'swiper/modules';

// Swiper Core & Effect Styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/effect-cards';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import project1 from '../../assets/project_image.png';
import TitleLine from '../Include/TitleLine';

const PROJECTS_DATA = [
    {
        id: 1,
        title: 'Frontend Project',
        category: 'Frontend Projects',
        description:
            'This project is a responsive and visually clean frontend application developed with React.js and Tailwind CSS. It features modular components, smooth navigation, and consistent design patterns. The UI is optimized for mobile, tablet, and desktop devices, ensuring accessibility and performance while maintaining a modern look and feel.',
        image: project1,
        liveUrl: '#',
    },
    {
        id: 2,
        title: 'React E-Commerce Platform',
        category: 'React Projects',
        description:
            'A full-featured modern online store built using React.js, React Router, and Tailwind CSS. Includes dynamic product filtering, interactive cart drawer, smooth page transitions, and a mobile-first checkout flow designed for fast load times and high conversion.',
        image: project1,
        liveUrl: '#',
    },
    {
        id: 3,
        title: 'Webflow Agency Portfolio',
        category: 'Webflow Projects',
        description:
            'Custom high-converting digital marketing agency website crafted in Webflow with fluid scroll animations, CMS-driven case studies, and pixel-perfect responsive breakpoints across desktop, tablet, and smartphone screens.',
        image: project1,
        liveUrl: '#',
    },
    {
        id: 4,
        title: 'React SaaS Analytics Dashboard',
        category: 'React Projects',
        description:
            'An interactive analytics and workflow management dashboard developed with React.js and GSAP micro-interactions. Built with reusable UI widgets, real-time data visualizations, and dark-mode architecture for seamless user experience.',
        image: project1,
        liveUrl: '#',
    },
    {
        id: 5,
        title: 'Creative Landing Page UI',
        category: 'Frontend Projects',
        description:
            'A sleek, conversion-focused landing page built with semantic HTML5, SCSS, and vanilla JavaScript. Engineered for cross-browser compatibility, crisp typography, and smooth scroll-triggered animations.',
        image: project1,
        liveUrl: '#',
    },
    {
        id: 6,
        title: 'Webflow Real Estate Showcase',
        category: 'Webflow Projects',
        description:
            'Interactive property listing and architectural showcase built with Webflow CMS and custom interactions. Features dynamic property filtering, smooth gallery sliders, and ultra-responsive layout adaptation.',
        image: project1,
        liveUrl: '#',
    },
];

const TABS = ['All', 'Frontend Projects', 'Webflow Projects', 'React Projects'];

// Wide & Balanced Project Card
const ProjectCard = ({ project }) => (
    <div className="w-full h-full bg-[#171a1d] rounded-2xl overflow-hidden shadow-[0_22px_50px_rgba(0,0,0,0.55)] border border-white/10 flex flex-col justify-between transition-transform duration-300">
        {/* Top Device Mockup / Project Image */}
        <div className="w-full p-2 md:p-4 h-auto md:h-60 lg:h-64 bg-transparent overflow-hidden relative group shrink-0">
            <img
                src={project.image}
                alt={project.title}
                className="w-full h-auto object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute top-3.5 right-3.5 bg-[#171a1d]/85 backdrop-blur-sm text-gray-200 text-[11px] font-medium px-3 py-1 rounded-full border border-white/10">
                {project.category}
            </span>
        </div>
        {/* h-44 min-[390px]:h-48 md:h-60 lg:h-64  */}
        {/* Bottom Content: Underlined Bold Title + Short Description */}
        <div className="p-[10px] md:p-5 flex-1 flex flex-col justify-start text-left bg-transparent">
            <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-fit mb-2.5 md:mb-3 group"
            >
                <h3 className="text-lg min-[390px]:text-xl md:text-2xl font-bold text-white underline decoration-2 underline-offset-4 group-hover:text-[#cf1f1f] transition-colors">
                    {project.title}
                </h3>
            </a>

            <p className="text-gray-200 text-xs md:text-sm leading-relaxed line-clamp-4">
                {project.description}
            </p>
        </div>
    </div>
);

export default function Projects() {
    const [selectedTab, setSelectedTab] = useState('All');
    const [isMobile, setIsMobile] = useState(false);

    // Detect screen size (< 768px = Mobile Cards Slider, >= 768px = Desktop 1280px Coverflow Slider)
    useEffect(() => {
        const checkViewport = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkViewport();
        window.addEventListener('resize', checkViewport);
        return () => window.removeEventListener('resize', checkViewport);
    }, []);

    const filteredProjects =
        selectedTab === 'All'
            ? PROJECTS_DATA
            : PROJECTS_DATA.filter((project) => project.category === selectedTab);

    return (
        <section className="w-full bg-[#171a1d] text-white py-16 sm:py-24 px-3 sm:px-6 overflow-x-clip select-none">
            {/* Custom Swiper 1280px Width, 3D Perspective, Pagination & Navigation Styling */}
            <style>{`
        .desktop-coverflow-swiper.swiper {
          width: 100% !important;
          max-width: 1280px !important;
        }
        .desktop-coverflow-swiper.swiper-3d {
          perspective: 100px !important;
        }
        .desktop-pagination-box .swiper-pagination-bullet,
        .mobile-pagination-box .swiper-pagination-bullet {
          background: #6b7280;
          opacity: 0.75;
          width: 9px;
          height: 9px;
          margin: 0 4px !important;
          transition: all 0.3s ease;
          cursor: pointer;
        }
        .desktop-pagination-box .swiper-pagination-bullet-active,
        .mobile-pagination-box .swiper-pagination-bullet-active {
          background: #cf1f1f;
          opacity: 1;
          width: 24px;
          border-radius: 9999px;
        }
        .desktop-coverflow-swiper .swiper-button-next,
        .desktop-coverflow-swiper .swiper-button-prev {
          color: #ffffff;
          background: rgba(23, 26, 29, 0.9);
          width: 46px;
          height: 46px;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
          transition: all 0.3s ease;
          z-index: 30;
        }
        .desktop-coverflow-swiper .swiper-button-next {
          right: 12px;
        }
        .desktop-coverflow-swiper .swiper-button-prev {
          left: 12px;
        }
        .desktop-coverflow-swiper .swiper-button-next:hover,
        .desktop-coverflow-swiper .swiper-button-prev:hover {
          background: #cf1f1f;
          border-color: #cf1f1f;
        }
        .desktop-coverflow-swiper .swiper-button-next::after,
        .desktop-coverflow-swiper .swiper-button-prev::after {
          font-size: 16px;
          font-weight: bold;
        }
      `}</style>

            {/* 1280px Max-Width Container */}
            <div className="w-full max-w-[1280px] mx-auto flex flex-col items-center">
                {/* Section Heading */}
                <h2 className="text-center text-[38px] font-bold">Projects</h2>
                <TitleLine></TitleLine>

                {/* Single-Line Balanced Category Tabs */}
                <div className="w-full max-w-full flex flex-nowrap items-center justify-between sm:justify-center gap-1 sm:gap-3 mb-10 sm:mb-14">
                    {TABS.map((tab) => {
                        const isTabActive = selectedTab === tab;
                        return (
                            <button
                                key={tab}
                                onClick={() => setSelectedTab(tab)}
                                className={`whitespace-nowrap shrink-0 px-1.5 min-[360px]:px-2 min-[400px]:px-2.5 sm:px-5 py-1.5 sm:py-2.5 rounded-full text-[8.5px] min-[360px]:text-[9.5px] min-[400px]:text-[10.5px] sm:text-sm font-semibold tracking-tight sm:tracking-wide transition-all duration-300 cursor-pointer ${isTabActive
                                        ? 'bg-[#cf1f1f] text-white shadow-[0_8px_25px_rgba(207,31,31,0.42)]'
                                        : 'bg-[#1D1D1D] text-gray-300 hover:bg-[#272727] hover:text-white'
                                    }`}
                            >
                                {tab}
                            </button>
                        );
                    })}
                </div>

                {/* Conditional Slider: Mobile = Effect Cards | Desktop = Full 1280px 3D Coverflow Stack */}
                <div className="w-full max-w-[1280px] flex justify-center">
                    {isMobile ? (
                        /* MOBILE SLIDER: Swiper Effect Cards with External Pagination Below Card */
                        <div className="w-full max-w-[295px] min-[390px]:max-w-[325px] mx-auto pt-1 pb-4 flex flex-col items-center">
                            <div className="w-full px-2">
                                <Swiper
                                    key={`mobile-${selectedTab}`}
                                    effect={'cards'}
                                    grabCursor={true}
                                    modules={[EffectCards, Pagination]}
                                    pagination={{
                                        el: '.mobile-pagination-box',
                                        clickable: true,
                                    }}
                                    cardsEffect={{
                                        perSlideOffset: 7,
                                        perSlideRotate: 2,
                                        rotate: true,
                                        slideShadows: true,
                                    }}
                                    className="w-full !overflow-visible"
                                >
                                    {filteredProjects.map((project) => (
                                        <SwiperSlide key={project.id} className="rounded-2xl">
                                            <ProjectCard project={project} />
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            </div>

                            {/* Navigation Dots Placed Cleanly Below the Card Stack */}
                            <div className="mobile-pagination-box mt-8 flex items-center justify-center min-h-[16px]" />
                        </div>
                    ) : (
                        /* DESKTOP & TABLET SLIDER: Full 1280px 3D Coverflow Stack */
                        <div className="w-full max-w-[1280px] flex flex-col items-center">
                            <Swiper
                                key={`desktop-${selectedTab}`}
                                effect={'coverflow'}
                                grabCursor={true}
                                centeredSlides={true}
                                slidesPerView={'auto'}
                                initialSlide={filteredProjects.length > 2 ? 2 : filteredProjects.length > 1 ? 1 : 0}
                                coverflowEffect={{
                                    rotate: 22,
                                    stretch: 135,
                                    depth: 130,
                                    modifier: 1,
                                    slideShadows: true,
                                }}
                                pagination={{
                                    el: '.desktop-pagination-box',
                                    clickable: true,
                                }}
                                navigation={true}
                                modules={[EffectCoverflow, Pagination, Navigation]}
                                className="desktop-coverflow-swiper w-full max-w-[1280px] py-4"
                            >
                                {filteredProjects.map((project) => (
                                    <SwiperSlide
                                        key={project.id}
                                        className="!w-[440px] lg:!w-[510px] xl:!w-[540px] rounded-2xl"
                                    >
                                        <ProjectCard project={project} />
                                    </SwiperSlide>
                                ))}
                            </Swiper>

                            {/* Desktop Pagination Dots Below the Cards */}
                            <div className="desktop-pagination-box mt-7 flex items-center justify-center min-h-[16px]" />
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}