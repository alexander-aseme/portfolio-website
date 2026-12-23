"use client";

import React from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import { useRouter } from "next/navigation";
import NavBar from "../../components/NavBar";
import { projects } from "../projectsData";
import { shareTech } from "@/app/fonts";

export default function ProjectPage({ params }) {
  const router = useRouter();
  const { slug } = React.use(params); // Unwrap the params Promise
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return notFound();
  }

  return (
    <>
      <NavBar activePage="projects" />
      <main className="w-full my-10 md:my-15">
        <div className="px-5 md:px-[18%]">
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => router.back()}
              className="text-green-500 text-2xl hover:text-green-700 dark:hover:text-green-400"
              aria-label="Back"
              type="button"
            >
              ←
            </button>
            <h1 className={`${shareTech.className} text-4xl md:text-5xl font-bold text-green-500`}>
              {project.title}
            </h1>
          </div>
          <div className={`text-lg text-gray-700 dark:text-gray-300 mb-4 ${project.aside ? 'grid gap-x-10 gap-y-4 xl:grid-cols-[minmax(0,1fr)_340px]' : ''}`}>
            {project.description}
            {project.aside && <div>{project.aside}</div>}
          </div>
          {project.media && <div className="mt-8">{project.media}</div>}
          <div className="border-b-2 border-gray-300 dark:border-gray-700 mb-8"></div>
          {project.details}
        </div>
      </main>
    </>
  );
}