import React, { useState, useRef, useEffect } from 'react';
import TitleLine from '../Include/TitleLine';

/**
 * 18 Custom High-Precision Inline SVG Icons
 * Each icon adapts smoothly between default brand colors and active/hover state
 */

// 1. HTML (HTML5 Shield)
const HtmlIcon = ({ isActive }) => (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 min-[390px]:w-7 min-[390px]:h-7 sm:w-10 sm:h-10 transition-all duration-300">
        <path d="M4.1 3.1h15.8l-1.44 16.15L12 21.05l-6.46-1.8L4.1 3.1z" fill={isActive ? '#111111' : '#E34F26'} />
        <path d="M12 4.42v15.24l5.23-1.45 1.17-13.79H12z" fill={isActive ? '#1C1C1C' : '#EF652A'} />
        <path
            d="M7.3 7.4h9.4l-.22 2.45H9.82l.23 2.52h6.21l-.53 5.74L12 19.15l-3.73-1.04-.26-2.88h2.36l.13 1.46 1.5.41 1.5-.41.18-1.92H7.96L7.3 7.4z"
            fill="#FFFFFF"
        />
    </svg>
);

// 2. CSS (CSS3 Shield)
const CssIcon = ({ isActive }) => (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 min-[390px]:w-7 min-[390px]:h-7 sm:w-10 sm:h-10 transition-all duration-300">
        <path d="M4.1 3.1h15.8l-1.44 16.15L12 21.05l-6.46-1.8L4.1 3.1z" fill={isActive ? '#111111' : '#1572B6'} />
        <path d="M12 4.42v15.24l5.23-1.45 1.17-13.79H12z" fill={isActive ? '#1C1C1C' : '#33A9DC'} />
        <path
            d="M7.4 7.4h9.2l-.23 2.45H12v2.1h4.18l-.48 5.2-3.7 1.04-3.7-1.04-.26-2.85h2.35l.13 1.42 1.48.4 1.48-.4.18-1.85H7.82l-.42-6.47z"
            fill="#FFFFFF"
        />
    </svg>
);

// 3. SCSS (Sass Script Mark)
const ScssIcon = ({ isActive }) => (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 min-[390px]:w-7 min-[390px]:h-7 sm:w-10 sm:h-10 transition-all duration-300">
        <rect x="2.5" y="4" width="19" height="16" rx="3.5" fill={isActive ? '#111111' : '#CC6699'} />
        <text
            x="12"
            y="15"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7.4"
            fontWeight="800"
            fontStyle="italic"
            fontFamily="Georgia, serif"
            letterSpacing="-0.3"
        >
            SCSS
        </text>
    </svg>
);

// 4. JavaScript (JS Yellow Square)
const JavaScriptIcon = ({ isActive }) => (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 min-[390px]:w-7 min-[390px]:h-7 sm:w-10 sm:h-10 transition-all duration-300">
        <rect x="3" y="3" width="18" height="18" rx="2.5" fill={isActive ? '#111111' : '#F7DF1E'} />
        <path
            d="M11.5 15.6c0 1.42-.83 2.1-2.05 2.1-.93 0-1.51-.47-1.8-1.06l1-.6c.19.34.41.6.8.6.41 0 .66-.17.66-.83v-4.12h1.39v3.91zm3.76 2.1c-1.15 0-1.9-.55-2.26-1.27l1-.59c.27.44.63.76 1.25.76.53 0 .86-.26.86-.63 0-.44-.34-.6-.94-.86l-.32-.14c-.93-.39-1.54-.89-1.54-1.93 0-.96.73-1.69 1.87-1.69.81 0 1.39.28 1.81 1.03l-.98.63c-.22-.39-.45-.55-.83-.55-.38 0-.62.24-.62.55 0 .38.24.54.79.78l.32.14c1.09.47 1.71.95 1.71 2.02 0 1.15-.91 1.78-2.12 1.78z"
            fill={isActive ? '#FFFFFF' : '#121212'}
        />
    </svg>
);

// 5. React.js (Atom Logo)
const ReactIcon = ({ isActive }) => (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 min-[390px]:w-7 min-[390px]:h-7 sm:w-10 sm:h-10 transition-all duration-300">
        <circle cx="12" cy="12" r="2.15" fill={isActive ? '#FFFFFF' : '#61DAFB'} />
        <g stroke={isActive ? '#FFFFFF' : '#61DAFB'} strokeWidth="1.25">
            <ellipse cx="12" cy="12" rx="10" ry="4.2" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
        </g>
    </svg>
);

// 6. React Router (Chevron & Loop Nodes)
const ReactRouterIcon = ({ isActive }) => (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 min-[390px]:w-7 min-[390px]:h-7 sm:w-10 sm:h-10 transition-all duration-300">
        <path
            d="M5 7.5h7.2a3.3 3.3 0 0 1 0 6.6H8.8l6.7 4.4"
            stroke={isActive ? '#FFFFFF' : '#CA4245'}
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <circle cx="5" cy="7.5" r="2.1" fill={isActive ? '#111111' : '#FFFFFF'} stroke={isActive ? '#FFFFFF' : '#CA4245'} strokeWidth="1.5" />
        <circle cx="5" cy="16.5" r="2.1" fill={isActive ? '#FFFFFF' : '#CA4245'} />
        <circle cx="16.5" cy="18.5" r="2.1" fill={isActive ? '#111111' : '#FFFFFF'} stroke={isActive ? '#FFFFFF' : '#CA4245'} strokeWidth="1.5" />
    </svg>
);

// 7. Tailwind CSS (Double Wave)
const TailwindIcon = ({ isActive }) => (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 min-[390px]:w-7 min-[390px]:h-7 sm:w-10 sm:h-10 transition-all duration-300">
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 6c-2.667 0-4.333 1.333-5 4 1-1.333 2.167-1.833 3.5-1.5.76.19 1.305.74 1.907 1.35C13.39 10.847 14.527 12 17 12c2.667 0 4.333-1.333 5-4-1 1.333-2.167 1.833-3.5 1.5-.76-.19-1.305-.74-1.907-1.35C15.61 7.153 14.473 6 12 6zM7 12c-2.667 0-4.333 1.333-5 4 1-1.333 2.167-1.833 3.5-1.5.76.19 1.305.74 1.907 1.35C8.39 16.847 9.527 18 12 18c2.667 0 4.333-1.333 5-4-1 1.333-2.167 1.833-3.5 1.5-.76-.19-1.305-.74-1.907-1.35C10.61 13.153 9.473 12 7 12z"
            fill={isActive ? '#FFFFFF' : '#38BDF8'}
        />
    </svg>
);

// 8. Bootstrap (Purple 'B' Badge)
const BootstrapIcon = ({ isActive }) => (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 min-[390px]:w-7 min-[390px]:h-7 sm:w-10 sm:h-10 transition-all duration-300">
        <rect x="3" y="3.5" width="18" height="17" rx="4" fill={isActive ? '#111111' : '#7952B3'} />
        <path
            d="M8.6 7.3h4.1c1.65 0 2.7.82 2.7 2.15 0 .93-.56 1.65-1.42 1.92v.06c1.12.22 1.82 1.03 1.82 2.17 0 1.56-1.2 2.5-3.1 2.5H8.6V7.3zm2.15 3.55h1.55c.82 0 1.32-.4 1.32-1.05 0-.64-.48-1.02-1.28-1.02h-1.59v2.07zm0 3.77h1.75c.92 0 1.45-.43 1.45-1.15 0-.72-.55-1.14-1.5-1.14h-1.7v2.29z"
            fill="#FFFFFF"
        />
    </svg>
);

// 9. Webflow (Signature 'W')
const WebflowIcon = ({ isActive }) => (
    <svg viewBox="0 0 64 42" fill="none" className="w-6 h-6 min-[390px]:w-7 min-[390px]:h-7 sm:w-10 sm:h-10 transition-all duration-300">
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M64 0L43.588 41.28H24.42L32.968 24.16H32.584C25.54 33.6 15.024 39.816 0 41.28V24.48C0 24.48 9.604 23.896 15.252 17.784H0V0H17.244V14.632L17.628 14.628L24.676 0H37.716V14.54L38.1 14.536L45.412 0H64Z"
            fill={isActive ? '#111111' : '#4353FF'}
        />
    </svg>
);

// 10. GSAP (GreenSock Vibrant Badge)
const GsapIcon = ({ isActive }) => (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 min-[390px]:w-7 min-[390px]:h-7 sm:w-10 sm:h-10 transition-all duration-300">
        <circle cx="12" cy="12" r="9.5" fill={isActive ? '#111111' : '#88CE02'} />
        <text
            x="12"
            y="14.4"
            textAnchor="middle"
            fill={isActive ? '#FFFFFF' : '#0B0B0B'}
            fontSize="6.5"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, sans-serif"
            letterSpacing="-0.2"
        >
            GSAP
        </text>
    </svg>
);

// 11. Node.js (Green Hexagon Mark)
const NodeJsIcon = ({ isActive }) => (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 min-[390px]:w-7 min-[390px]:h-7 sm:w-10 sm:h-10 transition-all duration-300">
        <path
            d="M12 2.2L20.5 7.1v9.8L12 21.8l-8.5-4.9V7.1L12 2.2z"
            fill={isActive ? '#111111' : '#339933'}
        />
        <text
            x="12"
            y="14.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
        >
            JS
        </text>
    </svg>
);

// 12. Express.js (Clean 'ex' Monogram)
const ExpressIcon = ({ isActive }) => (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 min-[390px]:w-7 min-[390px]:h-7 sm:w-10 sm:h-10 transition-all duration-300">
        <rect
            x="2.5"
            y="4.5"
            width="19"
            height="15"
            rx="3"
            stroke={isActive ? '#FFFFFF' : '#A3A3A3'}
            strokeWidth="1.5"
            fill={isActive ? '#111111' : 'transparent'}
        />
        <text
            x="12"
            y="15.2"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.5"
            fontWeight="400"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
            letterSpacing="-0.5"
        >
            ex
        </text>
    </svg>
);

// 13. REST APIs (Interconnected Nodes & Brackets)
const RestApiIcon = ({ isActive }) => (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 min-[390px]:w-7 min-[390px]:h-7 sm:w-10 sm:h-10 transition-all duration-300">
        <path
            d="M7.5 8L4 12l3.5 4M16.5 8L20 12l-3.5 4"
            stroke={isActive ? '#FFFFFF' : '#10B981'}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <circle cx="12" cy="12" r="2.2" fill={isActive ? '#111111' : '#38BDF8'} stroke={isActive ? '#FFFFFF' : '#38BDF8'} strokeWidth="1.5" />
        <path
            d="M12 6.5v3.3M12 14.2v3.3"
            stroke={isActive ? '#FFFFFF' : '#38BDF8'}
            strokeWidth="1.8"
            strokeLinecap="round"
        />
        <circle cx="12" cy="5.5" r="1.3" fill={isActive ? '#FFFFFF' : '#10B981'} />
        <circle cx="12" cy="18.5" r="1.3" fill={isActive ? '#FFFFFF' : '#10B981'} />
    </svg>
);

// 14. MongoDB (Green Leaf)
const MongoDbIcon = ({ isActive }) => (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 min-[390px]:w-7 min-[390px]:h-7 sm:w-10 sm:h-10 transition-all duration-300">
        <path
            d="M12.3 2.5c-.2-.3-.4-.3-.6 0C9.1 6.1 7.2 9.4 7.2 13.1c0 3.4 2.1 6.2 4.5 7.2v1.7h.8v-1.7c2.4-1 4.5-3.8 4.5-7.2 0-3.7-1.9-7-4.7-10.6z"
            fill={isActive ? '#111111' : '#47A248'}
        />
        <path
            d="M12 4.2v16.1c2.2-1 4.1-3.6 4.1-6.9 0-3.3-1.7-6.3-4.1-9.2z"
            fill={isActive ? '#222222' : '#58AA50'}
        />
        <path d="M12 6.5v13.8" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" />
    </svg>
);

// 15. Git (Branching Diamond)
const GitIcon = ({ isActive }) => (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 min-[390px]:w-7 min-[390px]:h-7 sm:w-10 sm:h-10 transition-all duration-300">
        <rect
            x="12"
            y="2.4"
            width="13.5"
            height="13.5"
            rx="2"
            transform="rotate(45 12 2.4)"
            fill={isActive ? '#111111' : '#F05032'}
        />
        <path
            d="M9.6 7.4l4.8 4.8M12 9.8v4.8"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
        />
        <circle cx="12" cy="9.8" r="1.4" fill="#FFFFFF" />
        <circle cx="14.6" cy="12.4" r="1.4" fill="#FFFFFF" />
        <circle cx="12" cy="15" r="1.4" fill="#FFFFFF" />
    </svg>
);

// 16. AI-Powered Development Tools (Neural Sparkle Chip)
const AiToolsIcon = ({ isActive }) => (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 min-[390px]:w-7 min-[390px]:h-7 sm:w-10 sm:h-10 transition-all duration-300">
        <rect
            x="5"
            y="5"
            width="14"
            height="14"
            rx="3.5"
            fill={isActive ? '#111111' : '#1E1B4B'}
            stroke={isActive ? '#FFFFFF' : '#A855F7'}
            strokeWidth="1.6"
        />
        <path
            d="M12 7.8l1.15 3.05L16.2 12l-3.05 1.15L12 16.2l-1.15-3.05L7.8 12l3.05-1.15L12 7.8z"
            fill={isActive ? '#FFFFFF' : '#38BDF8'}
        />
        <path
            d="M9 3v2M15 3v2M9 19v2M15 19v2M3 9h2M3 15h2M19 9h2M19 15h2"
            stroke={isActive ? '#FFFFFF' : '#C084FC'}
            strokeWidth="1.5"
            strokeLinecap="round"
        />
    </svg>
);

// 17. Responsive Web Design (Desktop + Mobile Multi-Screen)
const ResponsiveIcon = ({ isActive }) => (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 min-[390px]:w-7 min-[390px]:h-7 sm:w-10 sm:h-10 transition-all duration-300">
        <path
            d="M4 6.5A1.5 1.5 0 0 1 5.5 5h11A1.5 1.5 0 0 1 18 6.5V9h-1.8V6.8H5.8v7.4h6.4V16H5.5A1.5 1.5 0 0 1 4 14.5v-8z"
            fill={isActive ? '#FFFFFF' : '#2DD4BF'}
        />
        <path d="M8.5 18.5h4.2" stroke={isActive ? '#FFFFFF' : '#2DD4BF'} strokeWidth="1.8" strokeLinecap="round" />
        <rect
            x="14"
            y="10.5"
            width="6"
            height="9"
            rx="1.3"
            fill={isActive ? '#111111' : '#0F172A'}
            stroke={isActive ? '#FFFFFF' : '#38BDF8'}
            strokeWidth="1.6"
        />
        <circle cx="17" cy="17.5" r="0.65" fill={isActive ? '#FFFFFF' : '#38BDF8'} />
    </svg>
);

// 18. Cross-Browser Compatibility (Browser Window + Check)
const CrossBrowserIcon = ({ isActive }) => (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 min-[390px]:w-7 min-[390px]:h-7 sm:w-10 sm:h-10 transition-all duration-300">
        <rect
            x="3.5"
            y="4.5"
            width="17"
            height="15"
            rx="2.5"
            fill={isActive ? '#111111' : '#1E293B'}
            stroke={isActive ? '#FFFFFF' : '#F59E0B'}
            strokeWidth="1.6"
        />
        <path d="M3.5 8.5h17" stroke={isActive ? '#FFFFFF' : '#F59E0B'} strokeWidth="1.4" />
        <circle cx="6.2" cy="6.5" r="0.7" fill={isActive ? '#FFFFFF' : '#EF4444'} />
        <circle cx="8.4" cy="6.5" r="0.7" fill={isActive ? '#FFFFFF' : '#F59E0B'} />
        <circle cx="10.6" cy="6.5" r="0.7" fill={isActive ? '#FFFFFF' : '#10B981'} />
        <path
            d="M9 14l2.1 2.1L15.4 11.8"
            stroke={isActive ? '#FFFFFF' : '#38BDF8'}
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

// Complete 18 Skills Data Array
const SKILLS_DATA = [
    // Frontend
    { id: 'html', name: 'HTML', category: 'Frontend', Icon: HtmlIcon },
    { id: 'css', name: 'CSS', category: 'Frontend', Icon: CssIcon },
    { id: 'scss', name: 'SCSS', category: 'Frontend', Icon: ScssIcon },
    { id: 'javascript', name: 'JavaScript', category: 'Frontend', Icon: JavaScriptIcon },
    { id: 'react', name: 'React.js', category: 'Frontend', Icon: ReactIcon },
    { id: 'react-router', name: 'React Router', category: 'Frontend', Icon: ReactRouterIcon },
    { id: 'tailwind', name: 'Tailwind CSS', category: 'Frontend', Icon: TailwindIcon },
    { id: 'bootstrap', name: 'Bootstrap', category: 'Frontend', Icon: BootstrapIcon },
    { id: 'webflow', name: 'Webflow', category: 'Frontend', Icon: WebflowIcon },
    { id: 'gsap', name: 'GSAP', category: 'Frontend', Icon: GsapIcon },

    // Backend & DB
    { id: 'nodejs', name: 'Node.js', category: 'Backend & DB', Icon: NodeJsIcon },
    { id: 'expressjs', name: 'Express.js', category: 'Backend & DB', Icon: ExpressIcon },
    { id: 'rest-apis', name: 'REST APIs', category: 'Backend & DB', Icon: RestApiIcon },
    { id: 'mongodb', name: 'MongoDB', category: 'Backend & DB', Icon: MongoDbIcon },

    // Tools & Workflow
    { id: 'git', name: 'Git', category: 'Tools & Workflow', Icon: GitIcon },
    { id: 'ai-tools', name: 'AI-Powered Development Tools', category: 'Tools & Workflow', Icon: AiToolsIcon },
    { id: 'responsive', name: 'Responsive Web Design', category: 'Tools & Workflow', Icon: ResponsiveIcon },
    { id: 'cross-browser', name: 'Cross-Browser Compatibility', category: 'Tools & Workflow', Icon: CrossBrowserIcon },
];

const CATEGORIES = ['All', 'Frontend', 'Backend & DB', 'Tools & Workflow'];

export default function Skill() {
    const [activeSkill, setActiveSkill] = useState('webflow');
    const [selectedCategory, setSelectedCategory] = useState('All');

    // Refs & state for smooth Mouse Click-and-Drag + Touch Horizontal Slider
    const scrollContainerRef = useRef(null);
    const isDraggingRef = useRef(false);
    const hasMovedRef = useRef(false);
    const startXRef = useRef(0);
    const scrollLeftRef = useRef(0);
    const [isGrabbing, setIsGrabbing] = useState(false);

    const filteredSkills =
        selectedCategory === 'All'
            ? SKILLS_DATA
            : SKILLS_DATA.filter((skill) => skill.category === selectedCategory);

    // Reset horizontal scroll position when category changes
    useEffect(() => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        }
    }, [selectedCategory]);

    // Mouse Drag Handlers (Click & Drag Left/Right)
    const handleMouseDown = (e) => {
        const slider = scrollContainerRef.current;
        if (!slider) return;
        isDraggingRef.current = true;
        hasMovedRef.current = false;
        setIsGrabbing(true);
        startXRef.current = e.pageX - slider.offsetLeft;
        scrollLeftRef.current = slider.scrollLeft;
    };

    const handleMouseMove = (e) => {
        if (!isDraggingRef.current) return;
        const slider = scrollContainerRef.current;
        if (!slider) return;
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startXRef.current) * 1.4; // Drag scroll speed multiplier
        if (Math.abs(walk) > 5) {
            hasMovedRef.current = true;
            e.preventDefault();
            slider.scrollLeft = scrollLeftRef.current - walk;
        }
    };

    const stopDragging = () => {
        isDraggingRef.current = false;
        setIsGrabbing(false);
        // Reset hasMoved flag shortly after mouseup so normal clicks work cleanly
        setTimeout(() => {
            hasMovedRef.current = false;
        }, 50);
    };

    return (
        <section className="w-full bg-[#171a1d] text-white py-14 sm:py-24 px-3 sm:px-8 select-none">
            {/* Custom Horizontal Scrollbar Styling */}
            <style>{`
        .mobile-skill-scrollbar::-webkit-scrollbar {
          height: 6px;
        }
        .mobile-skill-scrollbar::-webkit-scrollbar-track {
          background: #25282c;
          border-radius: 9999px;
          margin: 0 12px;
        }
        .mobile-skill-scrollbar::-webkit-scrollbar-thumb {
          background: #cf1f1f;
          border-radius: 9999px;
        }
        .mobile-skill-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #e62929;
        }
        .mobile-skill-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: #cf1f1f #25282c;
          -webkit-overflow-scrolling: touch;
        }
      `}</style>

            <h2 className="text-center text-[38px] font-bold">My Skill</h2>
            <TitleLine></TitleLine>

            <div className="max-w-7xl mx-auto flex flex-col items-center">
                {/* Single-Line Balanced Category Filter Tabs */}
                <div className="w-full flex flex-nowrap items-center justify-between sm:justify-center gap-1 sm:gap-3 mb-10 sm:mb-20">
                    {CATEGORIES.map((category) => {
                        const isTabActive = selectedCategory === category;
                        return (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`whitespace-nowrap px-2.5 min-[390px]:px-3 sm:px-5 py-2 sm:py-2.5 rounded-full text-[10px] min-[375px]:text-[11px] min-[410px]:text-xs sm:text-sm font-semibold tracking-tight sm:tracking-wide transition-all duration-300 cursor-pointer ${isTabActive
                                    ? 'bg-[#cf1f1f] text-white shadow-[0_8px_25px_rgba(207,31,31,0.42)]'
                                    : 'bg-[#1D1D1D] text-gray-300 hover:bg-[#272727] hover:text-white'
                                    }`}
                            >
                                {category}
                            </button>
                        );
                    })}
                </div>

                {/* Skills Slider Grid: 3 Rows + 3 Columns Horizontal Scroll on Mobile (< 640px), Standard Grid on Tablet & Desktop */}
                <div
                    ref={scrollContainerRef}
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={stopDragging}
                    onMouseLeave={stopDragging}
                    className={`
            w-full
            grid grid-flow-col grid-rows-3 auto-cols-[calc(33.333%-0.5rem)] gap-x-3 gap-y-7 overflow-x-auto pt-4 pb-6 px-1 mobile-skill-scrollbar
            ${isGrabbing ? 'cursor-grabbing snap-none' : 'cursor-grab sm:cursor-default snap-x snap-mandatory'}
            sm:grid-flow-row sm:grid-rows-none sm:auto-cols-auto sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 sm:gap-y-20 sm:gap-x-10 sm:overflow-visible sm:pt-0 sm:pb-0 sm:px-0
            place-items-start justify-items-center
          `}
                >
                    {filteredSkills.map(({ id, name, Icon }) => {
                        const isActive = activeSkill === id;

                        return (
                            <div
                                key={id}
                                onMouseEnter={() => {
                                    if (!isDraggingRef.current) setActiveSkill(id);
                                }}
                                onClick={() => {
                                    if (!hasMovedRef.current) setActiveSkill(id);
                                }}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        setActiveSkill(id);
                                    }
                                }}
                                aria-label={`${name} skill`}
                                className="group snap-start flex flex-col items-center w-full max-w-[165px] cursor-pointer focus:outline-none"
                            >
                                {/* 45-Degree Rotated Diamond Card */}
                                <div
                                    className={`relative w-14 h-14 min-[390px]:w-16 min-[390px]:h-16 sm:w-28 sm:h-28 flex items-center justify-center rotate-45 transition-all duration-300 ease-out ${isActive
                                        ? 'bg-[#cf1f1f] rounded-none scale-105 shadow-[0_10px_28px_rgba(207,31,31,0.42)]'
                                        : 'bg-[#1D1D1D] hover:bg-[#252525] rounded-[14px] sm:rounded-[24px]'
                                        }`}
                                >
                                    {/* Counter-Rotated Inner Logo */}
                                    <div className="-rotate-45 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 pointer-events-none">
                                        <Icon isActive={isActive} />
                                    </div>
                                </div>

                                {/* Clean White Bold Skill Label */}
                                <span
                                    className={`mt-4 sm:mt-9 text-center text-[10.5px] min-[390px]:text-[11.5px] sm:text-[15px] font-semibold leading-snug tracking-wide transition-colors duration-300 px-0.5 ${isActive ? 'text-white' : 'text-gray-200 group-hover:text-white'
                                        }`}
                                >
                                    {name}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
} 