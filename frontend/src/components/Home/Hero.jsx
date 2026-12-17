import { Link } from "react-router-dom";
import { ArrowRightIcon, DotIcon, SparklesIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

export default function Hero() {
    const heroRef = useRef(null);
    const dashboardRef = useRef(null);

    useGSAP(
        () => {
            const tl = gsap.timeline({
                defaults: {
                    ease: "power3.out",
                },
            });

            tl.from(".hero-badge", {
                y: 25,
                opacity: 0,
                duration: 0.7,
            })
                .from(
                    ".hero-title",
                    {
                        y: 70,
                        opacity: 0,
                        duration: 1,
                    },
                    "-=0.35"
                )
                .from(
                    ".hero-description",
                    {
                        y: 30,
                        opacity: 0,
                        duration: 0.7,
                    },
                    "-=0.5"
                )
                .from(
                    ".hero-actions",
                    {
                        y: 25,
                        opacity: 0,
                        duration: 0.6,
                    },
                    "-=0.4"
                )
                .from(
                    ".hero-note",
                    {
                        opacity: 0,
                        duration: 0.5,
                    },
                    "-=0.2"
                )
                .from(
                    dashboardRef.current,
                    {
                        y: 100,
                        opacity: 0,
                        scale: 0.96,
                        duration: 1.2,
                    },
                    "-=0.2"
                );
        },
        { scope: heroRef }
    );

    return (
        <section
            ref={heroRef}
            className="
                relative
                min-h-screen
                overflow-hidden
                bg-[#070707]
                text-white
            "
        >
            {/* ===================================================== */}
            {/* BACKGROUND */}
            {/* ===================================================== */}

            {/* Grid */}
            <div
                className="
                    absolute
                    inset-0
                    opacity-[0.035]
                    pointer-events-none
                "
                style={{
                    backgroundImage: `
                        linear-gradient(
                            rgba(255,255,255,0.5) 1px,
                            transparent 1px
                        ),
                        linear-gradient(
                            90deg,
                            rgba(255,255,255,0.5) 1px,
                            transparent 1px
                        )
                    `,
                    backgroundSize: "64px 64px",
                }}
            />

            {/* Main red glow */}
            <motion.div
                animate={{
                    scale: [1, 1.12, 1],
                    opacity: [0.35, 0.55, 0.35],
                }}
                transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="
                    absolute
                    top-[-300px]
                    left-1/2
                    -translate-x-1/2
                    w-[700px]
                    h-[700px]
                    rounded-full
                    bg-red-600/20
                    blur-[150px]
                    pointer-events-none
                "
            />

            {/* Secondary glow */}
            <motion.div
                animate={{
                    x: [0, 80, 0],
                    y: [0, 40, 0],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="
                    absolute
                    top-[35%]
                    right-[-250px]
                    w-[500px]
                    h-[500px]
                    rounded-full
                    bg-red-500/10
                    blur-[130px]
                    pointer-events-none
                "
            />

            {/* ===================================================== */}
            {/* HERO CONTENT */}
            {/* ===================================================== */}

            <div
                className="
                    relative
                    z-10
                    max-w-7xl
                    mx-auto
                    px-5
                    sm:px-8
                    pt-28
                    pb-16
                    text-center
                "
            >
                {/* Badge */}

                <motion.div
                    whileHover={{
                        scale: 1.04,
                    }}
                    className="
                        hero-badge
                        inline-flex
                        items-center
                        gap-2
                        px-4
                        py-2
                        mb-8
                        rounded-full
                        border
                        border-red-500/20
                        bg-red-500/[0.07]
                        text-red-400
                        text-xs
                        sm:text-sm
                        tracking-wide
                        shadow-[0_0_30px_rgba(239,68,68,0.08)]
                    "
                >
                    <span className="relative flex size-2">
                        <span className="absolute inline-flex w-full h-full rounded-full bg-red-400 opacity-75 animate-ping" />
                        <span className="relative inline-flex size-2 rounded-full bg-red-500" />
                    </span>

                    AI-Powered Social Media Automation
                </motion.div>

                {/* Heading */}

                <h1
                    className="
                        hero-title
                        max-w-5xl
                        mx-auto
                        font-serif
                        text-5xl
                        sm:text-6xl
                        md:text-7xl
                        lg:text-[92px]
                        leading-[0.95]
                        tracking-tight
                        text-white
                    "
                >
                    Schedule smarter.
                    <br />

                    <span
                        className="
                            italic
                            text-transparent
                            bg-clip-text
                            bg-gradient-to-r
                            from-red-300
                            via-red-500
                            to-red-700
                        "
                    >
                        Grow faster.
                    </span>
                </h1>

                {/* Description */}

                <p
                    className="
                        hero-description
                        max-w-2xl
                        mx-auto
                        mt-8
                        text-base
                        sm:text-lg
                        leading-relaxed
                        text-white/45
                    "
                >
                    Create, schedule, and manage your social presence from
                    one intelligent workspace — with AI that helps write
                    captions, generate ideas, and engage with your audience.
                </p>

                {/* Actions */}

                <div
                    className="
                        hero-actions
                        mt-9
                        flex
                        flex-col
                        sm:flex-row
                        items-center
                        justify-center
                        gap-3
                    "
                >
                    <Link
                        to="/login"
                        className="
                            group
                            relative
                            inline-flex
                            items-center
                            justify-center
                            gap-2
                            w-full
                            sm:w-auto
                            px-8
                            py-3.5
                            rounded-full
                            bg-red-500
                            text-white
                            text-sm
                            font-medium
                            overflow-hidden
                            transition-all
                            duration-300
                            hover:bg-red-400
                            hover:shadow-[0_10px_50px_rgba(239,68,68,0.3)]
                        "
                    >
                        <span className="relative z-10">
                            Start for free
                        </span>

                        <ArrowRightIcon
                            className="
                                relative
                                z-10
                                size-4
                                transition-transform
                                duration-300
                                group-hover:translate-x-1
                            "
                        />

                        <span
                            className="
                                absolute
                                inset-0
                                -translate-x-full
                                bg-white/10
                                skew-x-12
                                transition-transform
                                duration-500
                                group-hover:translate-x-full
                            "
                        />
                    </Link>

                    <a
                        href="#how-it-works"
                        className="
                            inline-flex
                            items-center
                            justify-center
                            w-full
                            sm:w-auto
                            px-8
                            py-3.5
                            rounded-full
                            border
                            border-white/10
                            bg-white/[0.03]
                            backdrop-blur-md
                            text-white/70
                            text-sm
                            transition-all
                            duration-300
                            hover:bg-white/[0.07]
                            hover:text-white
                            hover:border-white/20
                        "
                    >
                        See how it works
                    </a>
                </div>

                <p
                    className="
                        hero-note
                        mt-5
                        text-xs
                        text-white/25
                    "
                >
                    No credit card required
                    <span className="mx-2 text-red-500/50">·</span>
                    Free forever plan available
                </p>
            </div>

            {/* ===================================================== */}
            {/* DASHBOARD */}
            {/* ===================================================== */}

            <div
                ref={dashboardRef}
                className="
                    relative
                    z-10
                    max-w-6xl
                    mx-auto
                    px-4
                    sm:px-8
                    pb-0
                "
            >
                {/* Outer glow */}

                <div
                    className="
                        absolute
                        left-1/2
                        bottom-0
                        -translate-x-1/2
                        w-[70%]
                        h-32
                        bg-red-500/10
                        blur-[100px]
                        pointer-events-none
                    "
                />

                {/* Dashboard shell */}

                <motion.div
                    whileHover={{
                        y: -4,
                    }}
                    transition={{
                        duration: 0.4,
                    }}
                    className="
                        relative
                        overflow-hidden
                        rounded-t-2xl
                        border
                        border-white/10
                        bg-[#101010]
                        shadow-[0_-20px_100px_rgba(0,0,0,0.5)]
                    "
                >
                    {/* Browser header */}

                    <div
                        className="
                            flex
                            items-center
                            gap-2
                            px-4
                            py-3
                            border-b
                            border-white/[0.06]
                            bg-white/[0.025]
                        "
                    >
                        <span className="size-2.5 rounded-full bg-red-500/70" />
                        <span className="size-2.5 rounded-full bg-white/20" />
                        <span className="size-2.5 rounded-full bg-white/10" />

                        <div
                            className="
                                flex-1
                                max-w-md
                                mx-auto
                                h-6
                                rounded-md
                                border
                                border-white/[0.05]
                                bg-black/30
                            "
                        />
                    </div>

                    {/* Dashboard */}

                    <div className="p-4 sm:p-6 bg-[#0b0b0b]">
                        {/* Stats */}

                        <div className="grid grid-cols-2 gap-3 mb-4 sm:grid-cols-4">
                            {[
                                {
                                    val: "12",
                                    label: "Scheduled",
                                },
                                {
                                    val: "48",
                                    label: "Published",
                                },
                                {
                                    val: "4",
                                    label: "Accounts",
                                },
                                {
                                    val: "3",
                                    label: "AI Rules",
                                },
                            ].map((stat, index) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{
                                        opacity: 0,
                                        y: 20,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    transition={{
                                        delay: 1.3 + index * 0.1,
                                        duration: 0.5,
                                    }}
                                    whileHover={{
                                        y: -3,
                                        borderColor:
                                            "rgba(239,68,68,0.25)",
                                    }}
                                    className="
                                        group
                                        rounded-xl
                                        p-4
                                        border
                                        border-white/[0.06]
                                        bg-white/[0.025]
                                        backdrop-blur
                                        transition-colors
                                    "
                                >
                                    <div
                                        className="
                                            text-2xl
                                            font-semibold
                                            text-white
                                        "
                                    >
                                        {stat.val}
                                    </div>

                                    <div
                                        className="
                                            mt-1
                                            text-[11px]
                                            text-white/30
                                        "
                                    >
                                        {stat.label}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Main activity panel */}

                        <div
                            className="
                                rounded-xl
                                border
                                border-white/[0.06]
                                bg-white/[0.02]
                                overflow-hidden
                            "
                        >
                            <div
                                className="
                                    flex
                                    items-center
                                    justify-between
                                    px-4
                                    py-4
                                    border-b
                                    border-white/[0.05]
                                "
                            >
                                <div className="flex items-center gap-2">
                                    <SparklesIcon className="size-4 text-red-400" />

                                    <span
                                        className="
                                            text-[10px]
                                            font-semibold
                                            tracking-[0.2em]
                                            uppercase
                                            text-white/40
                                        "
                                    >
                                        Recent Activity
                                    </span>
                                </div>

                                <span className="text-[10px] text-white/20">
                                    LIVE
                                </span>
                            </div>

                            <div className="divide-y divide-white/[0.04]">
                                {[
                                    {
                                        text: "Post published to LinkedIn & Twitter",
                                        time: "2m ago",
                                    },
                                    {
                                        text: "AI replied to 3 comments",
                                        time: "15m ago",
                                    },
                                    {
                                        text: "New post scheduled for tomorrow 9am",
                                        time: "1h ago",
                                    },
                                ].map((item, index) => (
                                    <motion.div
                                        key={item.text}
                                        initial={{
                                            opacity: 0,
                                            x: -15,
                                        }}
                                        animate={{
                                            opacity: 1,
                                            x: 0,
                                        }}
                                        transition={{
                                            delay: 1.6 + index * 0.15,
                                        }}
                                        className="
                                            flex
                                            items-center
                                            gap-3
                                            px-4
                                            py-4
                                        "
                                    >
                                        <span
                                            className="
                                                flex
                                                size-2
                                                shrink-0
                                                rounded-full
                                                bg-red-500/60
                                                shadow-[0_0_12px_rgba(239,68,68,0.4)]
                                            "
                                        />

                                        <span
                                            className="
                                                flex-1
                                                text-left
                                                text-xs
                                                sm:text-sm
                                                text-white/45
                                            "
                                        >
                                            {item.text}
                                        </span>

                                        <span
                                            className="
                                                shrink-0
                                                text-[10px]
                                                text-white/20
                                            "
                                        >
                                            {item.time}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Dashboard shine */}

                    <div
                        className="
                            absolute
                            inset-x-0
                            top-0
                            h-px
                            bg-gradient-to-r
                            from-transparent
                            via-red-500/40
                            to-transparent
                        "
                    />
                </motion.div>
            </div>

            {/* Bottom fade */}

            <div
                className="
                    absolute
                    bottom-0
                    left-0
                    right-0
                    h-32
                    bg-gradient-to-t
                    from-[#070707]
                    to-transparent
                    pointer-events-none
                "
            />
        </section>
    );
}