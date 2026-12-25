"use client";

import { motion } from "framer-motion";

export default function TextButton({
    children,
    text,
    uppercase = "none",
    overrideClassName,
    circleLeft = true,
    circleRight = true,
    textSize = 12,
}: {
    children?: React.ReactNode;
    text?: string;
    uppercase?: "none" | "capitalize" | "uppercase" | "lowercase" | "full-width" | "full-size-kana";
    overrideClassName?: string;
    circleLeft?: boolean;
    circleRight?: boolean;
    textSize?: number;
}) {
    const className =
        "relative flex w-fit flex-row items-center justify-center group transition-all duration-150";

    return (
        <span className={className}>
            {contentButton(
                children,
                textSize,
                uppercase,
                text,
                overrideClassName,
                circleLeft,
                circleRight
            )}
        </span>
    );
}

const contentButton = (
    children: React.ReactNode,
    textSize: number,
    uppercase: "none" | "capitalize" | "uppercase" | "lowercase" | "full-width" | "full-size-kana",
    text?: string,
    overrideClassName?: string,
    circleLeft?: boolean,
    circleRight?: boolean
) => {
    const characters = text?.split("") || [];

    return (
        <motion.span
            whileHover="hover"
            initial="initial"
            className={`relative block cursor-pointer py-2 ${overrideClassName ?? ""}`}
        >
            <span className="relative block">
                <motion.span
                    className="relative overflow-hidden flex"
                    style={{
                        fontSize: `${textSize}px`,
                        lineHeight: `${textSize + 1.5}px`,
                        textTransform: uppercase,
                    }}
                >
                    <span
                        className="text-transparent"
                        style={{ fontSize: `${textSize}px` }}
                    >
                        {text}
                    </span>
                    {/* The animated letters are drawn with CSS so the text is in the
                        HTML once, not three times, for crawlers and screen readers. */}
                    <span aria-hidden className="absolute top-0 left-0 flex">
                        {characters.map((char, index) => (
                            <motion.span
                                key={`white-${index}`}
                                data-char={char === " " ? "\u00A0" : char}
                                className="text-foreground before:content-[attr(data-char)]"
                                variants={{
                                    initial: { y: 0 },
                                    hover: { y: -textSize - 2 },
                                }}
                                transition={{
                                    type: "spring",
                                    stiffness: 400,
                                    damping: 25,
                                    delay: index * 0.01,
                                }}
                            />
                        ))}
                    </span>
                    <span aria-hidden className="absolute top-0 left-0 flex">
                        {characters.map((char, index) => (
                            <motion.span
                                key={`black-${index}`}
                                data-char={char === " " ? "\u00A0" : char}
                                className="text-primary before:content-[attr(data-char)]"
                                variants={{
                                    initial: { y: textSize },
                                    hover: { y: 0 },
                                }}
                                transition={{
                                    type: "spring",
                                    stiffness: 400,
                                    damping: 25,
                                    delay: index * 0.01,
                                }}
                            />
                        ))}
                    </span>
                </motion.span>
            </span>
        </motion.span>
    );
};
