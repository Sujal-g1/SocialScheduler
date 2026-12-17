import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowUpRightIcon,
    MenuIcon,
    XIcon,
    SparklesIcon,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
    const { user } = { user: false };

    const [isOpen, setIsOpen] = useState(false);
    const [active, setActive] = useState("");

    const navItems = [
        {
            id: "features",
            label: "Features",
        },
        {
            id: "how-it-works",
            label: "How it works",
        },
        {
            id: "pricing",
            label: "Pricing",
        },
    ];

    useEffect(() => {
        const sections = navItems
            .map(({ id }) => document.getElementById(id))
            .filter(Boolean);

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort(
                        (a, b) =>
                            b.intersectionRatio -
                            a.intersectionRatio
                    );

                if (visible.length > 0) {
                    setActive(visible[0].target.id);
                }
            },
            {
                rootMargin: "-35% 0px -55% 0px",
                threshold: [0.1, 0.25, 0.5],
            }
        );

        sections.forEach((section) =>
            observer.observe(section)
        );

        return () => observer.disconnect();
    }, []);

    const closeMenu = () => {
        setIsOpen(false);
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    const handleNavClick = (id) => {
        setActive(id);
        closeMenu();
    };

    return (
        <>
            {/* ================================================= */}
            {/* DESKTOP / MAIN NAV */}
            {/* ================================================= */}

            <motion.nav
                initial={{
                    y: -30,
                    opacity: 0,
                }}
                animate={{
                    y: 0,
                    opacity: 1,
                }}
                transition={{
                    duration: 0.7,
                    ease: [0.16, 1, 0.3, 1],
                }}
                className="
                    fixed
                    top-4
                    left-1/2
                    -translate-x-1/2
                    z-50
                    w-[calc(100%-24px)]
                    max-w-5xl
                "
            >
                <div
                    className="
                        relative
                        flex
                        items-center
                        justify-between
                        h-16
                        px-3
                        pl-5
                        rounded-2xl
                        border
                        border-white/[0.08]
                        bg-[#0c0c0c]/80
                        backdrop-blur-2xl
                        shadow-[0_10px_50px_rgba(0,0,0,0.35)]
                    "
                >
                    {/* Top shine */}
                    <div
                        className="
                            absolute
                            top-0
                            left-8
                            right-8
                            h-px
                            bg-gradient-to-r
                            from-transparent
                            via-white/15
                            to-transparent
                        "
                    />

                    {/* Logo */}

                    <Link
                        to="/"
                        onClick={() => {
                            closeMenu();
                            scrollToTop();
                        }}
                        className="relative z-10 flex items-center gap-2.5 group"
                    >
                        <div
                            className="
                                relative
                                flex
                                items-center
                                justify-center
                                size-8
                                rounded-xl
                                border
                                border-red-500/20
                                bg-red-500/10
                                overflow-hidden
                                transition-all
                                duration-300
                                group-hover:border-red-500/40
                                group-hover:bg-red-500/15
                            "
                        >
                            <img
                                src="/logo.svg"
                                alt="Scheduler"
                                className="
                                    size-5
                                    transition-transform
                                    duration-500
                                    group-hover:rotate-6
                                    group-hover:scale-110
                                "
                            />

                            <span
                                className="
                                    absolute
                                    inset-0
                                    bg-red-500/10
                                    blur-md
                                    opacity-0
                                    group-hover:opacity-100
                                    transition-opacity
                                    duration-300
                                "
                            />
                        </div>

                        <span
                            className="
                                hidden
                                sm:block
                                text-lg
                                font-serif
                                tracking-tight
                                text-white
                            "
                        >
                            Scheduler
                        </span>
                    </Link>

                    {/* Center Navigation */}

                    <div
                        className="
                            absolute
                            left-1/2
                            -translate-x-1/2
                            hidden
                            md:flex
                            items-center
                            p-1
                            rounded-xl
                            border
                            border-white/[0.05]
                            bg-white/[0.025]
                        "
                    >
                        {navItems.map((item) => {
                            const isActive =
                                active === item.id;

                            return (
                                <a
                                    key={item.id}
                                    href={`#${item.id}`}
                                    onClick={() =>
                                        handleNavClick(item.id)
                                    }
                                    className="
                                        relative
                                        px-4
                                        py-2
                                        text-xs
                                        font-medium
                                        tracking-wide
                                        transition-colors
                                        duration-300
                                    "
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="nav-active"
                                            className="
                                                absolute
                                                inset-0
                                                rounded-lg
                                                bg-white/[0.07]
                                                border
                                                border-white/[0.06]
                                            "
                                            transition={{
                                                type: "spring",
                                                stiffness: 400,
                                                damping: 30,
                                            }}
                                        />
                                    )}

                                    <span
                                        className={`
                                            relative z-10
                                            ${
                                                isActive
                                                    ? "text-white"
                                                    : "text-white/40 hover:text-white/80"
                                            }
                                        `}
                                    >
                                        {item.label}
                                    </span>
                                </a>
                            );
                        })}
                    </div>

                    {/* Right */}

                    <div className="flex items-center gap-2">
                        {user ? (
                            <Link
                                to="/dashboard"
                                className="
                                    hidden
                                    sm:flex
                                    items-center
                                    gap-2
                                    px-4
                                    py-2.5
                                    rounded-xl
                                    bg-red-500
                                    text-xs
                                    font-medium
                                    text-white
                                    transition-all
                                    duration-300
                                    hover:bg-red-400
                                    hover:shadow-[0_0_30px_rgba(239,68,68,0.25)]
                                "
                            >
                                Dashboard

                                <ArrowUpRightIcon className="size-3.5" />
                            </Link>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="
                                        hidden
                                        sm:block
                                        px-3
                                        py-2
                                        text-xs
                                        text-white/40
                                        transition-colors
                                        hover:text-white
                                    "
                                >
                                    Sign in
                                </Link>

                                <Link
                                    to="/login"
                                    className="
                                        group
                                        flex
                                        items-center
                                        gap-2
                                        px-4
                                        py-2.5
                                        rounded-xl
                                        bg-white
                                        text-xs
                                        font-semibold
                                        text-black
                                        transition-all
                                        duration-300
                                        hover:bg-red-500
                                        hover:text-white
                                        hover:shadow-[0_0_30px_rgba(239,68,68,0.25)]
                                    "
                                >
                                    <SparklesIcon className="size-3.5" />

                                    Get Started

                                    <ArrowUpRightIcon
                                        className="
                                            size-3.5
                                            transition-transform
                                            duration-300
                                            group-hover:translate-x-0.5
                                            group-hover:-translate-y-0.5
                                        "
                                    />
                                </Link>
                            </>
                        )}

                        {/* Mobile menu */}

                        <button
                            onClick={() =>
                                setIsOpen(!isOpen)
                            }
                            className="
                                md:hidden
                                flex
                                items-center
                                justify-center
                                size-10
                                rounded-xl
                                border
                                border-white/[0.08]
                                bg-white/[0.03]
                                text-white
                                transition-all
                                duration-300
                                hover:bg-white/[0.08]
                            "
                            aria-label={
                                isOpen
                                    ? "Close menu"
                                    : "Open menu"
                            }
                        >
                            <AnimatePresence
                                mode="wait"
                                initial={false}
                            >
                                {isOpen ? (
                                    <motion.div
                                        key="close"
                                        initial={{
                                            rotate: -90,
                                            opacity: 0,
                                        }}
                                        animate={{
                                            rotate: 0,
                                            opacity: 1,
                                        }}
                                        exit={{
                                            rotate: 90,
                                            opacity: 0,
                                        }}
                                    >
                                        <XIcon className="size-5" />
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="menu"
                                        initial={{
                                            rotate: 90,
                                            opacity: 0,
                                        }}
                                        animate={{
                                            rotate: 0,
                                            opacity: 1,
                                        }}
                                        exit={{
                                            rotate: -90,
                                            opacity: 0,
                                        }}
                                    >
                                        <MenuIcon className="size-5" />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </button>
                    </div>
                </div>

                {/* ================================================= */}
                {/* MOBILE MENU */}
                {/* ================================================= */}

                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{
                                opacity: 0,
                                y: -10,
                                scale: 0.98,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                                scale: 1,
                            }}
                            exit={{
                                opacity: 0,
                                y: -10,
                                scale: 0.98,
                            }}
                            transition={{
                                duration: 0.25,
                            }}
                            className="
                                mt-2
                                p-2
                                rounded-2xl
                                border
                                border-white/[0.08]
                                bg-[#0c0c0c]/95
                                backdrop-blur-2xl
                                shadow-[0_20px_60px_rgba(0,0,0,0.45)]
                            "
                        >
                            {navItems.map(
                                (item, index) => (
                                    <motion.a
                                        key={item.id}
                                        href={`#${item.id}`}
                                        onClick={() =>
                                            handleNavClick(
                                                item.id
                                            )
                                        }
                                        initial={{
                                            opacity: 0,
                                            x: -10,
                                        }}
                                        animate={{
                                            opacity: 1,
                                            x: 0,
                                        }}
                                        transition={{
                                            delay:
                                                index * 0.05,
                                        }}
                                        className="
                                            flex
                                            items-center
                                            justify-between
                                            px-4
                                            py-4
                                            rounded-xl
                                            text-sm
                                            text-white/50
                                            transition-all
                                            duration-300
                                            hover:bg-white/[0.04]
                                            hover:text-white
                                        "
                                    >
                                        <span>
                                            {item.label}
                                        </span>

                                        <ArrowUpRightIcon
                                            className="
                                                size-4
                                                text-red-400
                                            "
                                        />
                                    </motion.a>
                                )
                            )}

                            <div className="h-px my-2 bg-white/[0.06]" />

                            <Link
                                to="/login"
                                onClick={closeMenu}
                                className="
                                    flex
                                    items-center
                                    justify-center
                                    gap-2
                                    px-4
                                    py-3.5
                                    rounded-xl
                                    bg-red-500
                                    text-sm
                                    font-medium
                                    text-white
                                    transition-all
                                    duration-300
                                    hover:bg-red-400
                                "
                            >
                                <SparklesIcon className="size-4" />
                                Get Started
                            </Link>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.nav>
        </>
    );
}