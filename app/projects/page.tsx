import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { ProjectList } from "@/components/projects/project-list";

export const metadata: Metadata = {
  title: "Projects",
  description: "Mobile apps for health, money, faith, learning and business, plus a Mac app and work on the web.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-12 sm:px-8 md:pt-20">
      <PageHeader page="projects" title="Things I’ve built" intro={<p>I start from a real problem, build the first version, break it, fix it and keep going. These are the eleven apps I’d show you first.</p>} />
      <ProjectList />
    </div>
  );
}
