import Image from "next/image";
import type { Project } from "@/content/projects";
import { ProjectVisual } from "./ProjectVisual";

type Props = {
  project: Project;
  variant?: "hero" | "detail" | "mobile";
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/** Real screenshot for shipped work; generated visual for concept entries. */
export function ProjectMedia({ project, variant = "hero", className, sizes = "(min-width: 768px) 66vw, 100vw", priority }: Props) {
  if (project.images) {
    return (
      <Image
        src={project.images[variant]}
        alt={`${project.name} — ${variant === "mobile" ? "mobile view" : variant === "detail" ? "detail view" : "website"}`}
        width={variant === "mobile" ? 780 : 1600}
        height={variant === "mobile" ? 1688 : 1000}
        sizes={sizes}
        priority={priority}
        className={`h-full w-full object-cover object-top ${className ?? ""}`}
      />
    );
  }
  return (
    <ProjectVisual
      motif={project.motif}
      label={`Abstract concept visual for ${project.name} (placeholder)`}
      className={`h-full w-full ${className ?? ""}`}
    />
  );
}
