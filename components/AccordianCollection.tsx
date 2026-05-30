"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AccordionItem {
    id: string;
    label: string;
    title?: string;
    description?: string;
    content?: React.ReactNode;
    image?: string;
}

interface AccordionSplitProps {
    items?: AccordionItem[];
    backgroundColor?: string;
    containerBorderColor?: string;
    itemBorderColor?: string;
    labelColor?: string;
    titleColor?: string;
    descriptionColor?: string;
    defaultActive?: number | null;
    height?: string;
    borderRadius?: string;
}

const AccordionSplit: React.FC<AccordionSplitProps> = ({
    items = [
        {
            id: "1",
            label: "Design",
            title: "Craft-first components",
            description: "Every Uilora component starts from a visual concept, not a spec doc. The motion is the product.",
            image: "https://images.unsplash.com/photo-1774637777045-e7390fc657e8?q=80&w=1400&auto=format&fit=crop",
        },
        {
            id: "2",
            label: "Motion",
            title: "Spring physics by default",
            description: "Velocity-driven, scroll-driven, and gesture-driven animations built into every layer.",
            image: "https://images.unsplash.com/photo-1775348437069-0f2d58a180ee?w=1400&auto=format&fit=crop&q=60",
        },
        {
            id: "3",
            label: "Code",
            title: "You own the source",
            description: "No npm lock-in. Copy the TSX, paste it into your project, and it's yours to fork forever.",
            image: "https://images.unsplash.com/photo-1775214593108-5d577e88d219?w=1400&auto=format&fit=crop&q=60",
        },
        {
            id: "4",
            label: "Ship",
            title: "Production-ready",
            description: "SSR-compatible, WCAG-audited, and tested in live Next.js deployments before publishing.",
            image: "https://images.unsplash.com/photo-1774270905958-86e7eaeae23d?w=1400&auto=format&fit=crop&q=60",
        },
    ],
    backgroundColor = "transparent",
    containerBorderColor = "#e4e4e7",
    itemBorderColor = "#e4e4e7",
    labelColor = "#ffffff",
    titleColor = "#ffffff",
    descriptionColor = "#d4d4d8",
    defaultActive = null,
    height = "20rem",
    borderRadius = "0.75rem",
}) => {
    const [active, setActive] = useState<number | null>(defaultActive);

    return (
        <div
            className="flex w-full overflow-hidden"
            style={{
                height,
                borderRadius,
                border: `1px solid ${containerBorderColor}`,
                backgroundColor,
            }}
        >
            {items.map((item, i) => {
                const isActive = active === i;

                return (
                    <motion.div
                        key={item.id}
                        layout
                        onClick={() => setActive(isActive ? null : i)}
                        className={cn(
                            "relative group flex flex-col justify-end p-6 cursor-pointer",
                            isActive ? "flex-[4]" : "flex-1 border-l first:border-l-0"
                        )}
                        style={{
                            borderColor: !isActive ? itemBorderColor : "transparent",
                            backgroundImage: item.image
                                ? `linear-gradient(rgba(0,0,0,${isActive ? 0.3 : 0.15}), rgba(0,0,0,${isActive ? 0.72 : 0.45})), url(${item.image})`
                                : undefined,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            backgroundRepeat: "no-repeat",
                            transition: "flex 0.4s cubic-bezier(0.4,0,0.2,1)",
                        }}
                    >
                        {/* hover overlay */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-200 pointer-events-none" />

                        {/* label */}
                        <motion.h3
                            layout="position"
                            className="text-sm font-black writing-vertical-rl rotate-180 absolute top-6 left-1/2 -translate-x-1/2 z-10 tracking-wider uppercase"
                            style={{ color: labelColor }}
                        >
                            {item.label}
                        </motion.h3>

                        {/* content */}
                        {isActive && (
                            <motion.div
                                initial={{ opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.28, delay: 0.08 }}
                                className="relative z-10"
                            >
                                {item.title && (
                                    <p className="font-bold text-lg mb-1.5 tracking-tight" style={{ color: titleColor }}>
                                        {item.title}
                                    </p>
                                )}
                                {item.description && (
                                    <p className="text-sm leading-relaxed" style={{ color: descriptionColor }}>
                                        {item.description}
                                    </p>
                                )}
                                {item.content && (
                                    <div className="mt-2" style={{ color: descriptionColor }}>
                                        {item.content}
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </motion.div>
                );
            })}
        </div>
    );
};

export default AccordionSplit;