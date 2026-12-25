import userData from "@/config/userData";
import Image from "next/image";
import Link from "next/link";
import { GithubIcon, XIcon } from "../icons";
import { ThemeToggle } from "../theme-toggle";
import { Button } from "../ui/button";
import TextButton from "../ui/text-button";
import { Linkedin } from "lucide-react";

const Header = () => {
    const { name, profession, github, twitter,linkedIn } = userData.personalInfo;

    return (
        <header className="border-b border-border border-dashed fixed w-full max-w-4xl top-0 bg-site-background/90 backdrop-blur-xl z-50">
            <div className="p-4 w-full mx-auto border-border border-dashed xl:border-x">
                <div className="flex items-center gap-4 justify-between h-8">
                    <Link href="/" className="flex items-center gap-2 justify-center">
                        <Image
                            src="/pfp.jpg"
                            alt="Divyam Sharma"
                            width={104}
                            height={104}
                            className="size-10 zoom-in-20  object-cover rounded-md border"
                            priority
                        />
                        <div className="flex flex-col items-start justify-start font-medium tracking-tight text-sm">
                            <TextButton text={name} textSize={16} />
                            <span className="text-sm -mt-1 font-normal text-muted-foreground">
                                {profession}
                            </span>
                        </div>
                    </Link>
                    <div className="flex items-center">
                        <Button variant="ghost" size="icon" asChild>
                            <Link target="_blank" rel="me noopener" href={github} aria-label="GitHub profile">
                                <GithubIcon className="size-5" />
                            </Link>
                        </Button>
                        <Button variant="ghost" size="icon" asChild>
                            <Link target="_blank" rel="me noopener" href={linkedIn} aria-label="LinkedIn profile">
                                <Linkedin className="size-5" />
                            </Link>
                        </Button>
                        <Button variant="ghost" size="icon" asChild>
                            <Link target="_blank" rel="me noopener" href={twitter} aria-label="X profile">
                                <XIcon className="size-4" />
                            </Link>
                        </Button>
                        <ThemeToggle />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
