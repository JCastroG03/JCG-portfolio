import { projects } from "../assets/projects";

export default function Projects() {
    return (
        <>
            <div class="container mx-auto space-y-5">
                
                <h2 class="text-center text-3xl font-bold" >Projects</h2>
                
                { projects.map((project, index) => (
                    <div class="flex flex-col md:flex-row md:justify-between md:items-start">
                        <div class="flex-1 md:flex-[1]">
                            <p class="text-xl font-bold text-left"> {project.projectTitle} </p>
                            
                            {/* <div class=" w-[100px] h-[100px] bg-gray-300 flex items-center justify-center text-gray-600" alt="Project Logo">
                                No image
                            </div> */}
                            
                        </div>
                        
                        <div class="flex-1 md:flex-[2]">
                            <ul class="list-disc pl-5 space-y-1">
                                { project.bulletPoints.map((point, pointIndex) => (
                                    <li key={pointIndex} class="text-left">{point}</li>
                                ))}
                            </ul>
                            <div class="flex flex-row gap-3 pl-7">
                                {project.techStack.map((tech, techIndex) => (
                                    <div class="bg-sky-500/50 rounded-lg">
                                        <p class="p-1">{tech}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}

            </div>
        </>
    )
}