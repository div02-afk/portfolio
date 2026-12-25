"use client";

import Link from "next/link";
import TextButton from "./text-button";

type ExperienceCardProps = {
  id: number;
  companyName: string;
  role: string;
  startDate: string;
  endDate: string;
  slug: string;
  isLast: boolean;
};


const ExperienceCard = ({
  id,
  companyName,
  role,
  startDate,
  endDate,
  slug,
  isLast,
}: ExperienceCardProps) => {
  return (
    <Link
      href={`/experience/${slug}`}
      className="flex flex-col px-2 md:px-4 justify-center gap-2 group"
    >
      <div className="flex justify-center items-start gap-3">
        <div className="flex flex-col justify-center items-center">
          <div className={`w-px h-3 ${id === 1 ? "bg-transparent" : "bg-muted-foreground/30"}`} />
          <div className={`${id === 1 ? "bg-muted-foreground" : "bg-muted-foreground/30"} rounded-full size-3 group-hover:bg-foreground transition-colors`} />
          <div className={`w-px bg-muted-foreground/30 ${isLast ? "h-0" : "h-12"}`} />
        </div>
        <div className="size-full">
          <h3>
            <TextButton text={role} textSize={16} uppercase="capitalize" />
          </h3>
          <div className="flex w-full justify-between items-center">
            <p className="text-sm text-muted-foreground w-25 group-hover:text-foreground transition-colors">
              {companyName}</p>
            <div className="grow border-b border-dashed border-border" />
            <p className="text-sm text-muted-foreground text-right w-42.5 group-hover:text-foreground transition-colors">
              {startDate} - {endDate}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ExperienceCard;
