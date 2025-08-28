import { experiences } from "../assets/experiences"

export default function Experience() {
    return (
        <>
            <div class="container mx-auto space-y-5">
                <div class="">
                    <h2 class="text-center text-3xl font-bold">Experience</h2>   
                </div>
                
                { experiences.map((exp, index) => (

                    <div key={index} class="flex flex-col md:flex-row md:justify-between md:items-start md:gap-4">
                        {/* Left Side */}
                        <div class="flex-1 md:flex-[1]">
                            <p class="text-left text-xl font-bold flex-none m-0"> {exp.jobTitle} </p>
                            <p class="text-left text-md italic m-0"> {exp.company} </p>
                            
                        </div>

                        {/* Right Side */}
                        <div class="flex-1 md:flex-[2]">
                            <p class="text-left md:text-right m-0">{exp.location}</p>
                            <p class="text-left md:text-right m-0">{exp.timeRange}</p>
                            <ul class="list-disc">
                                { exp.bulletPoints.map((point, bulletIndex) => (
                                    <li class="text-left">{point}</li>
                                ))}
                            </ul>
                        </div>
                    </div>

                ))}

                {/* <div class="flex flex-col md:flex-row md:justify-between md:items-start md:gap-4">
                    <div class="flex-1 md:flex-[1]]">
                        <p class="flex-none m-0">Job Title That is Long</p>
                        <p class="m-0">Company</p>
                        
                    </div>
                    <div class="flex-1 md:flex-[2]">
                        <p class="m-0">Location</p>
                        <p class="m-0">(2020-Present)</p>
                        <ul class="list-disc">
                            <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                    Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
                    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla paria</li>
                            <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                    Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex</li>
                            <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                    Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
                    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
                    Excepteur sint occaecat cupidatat non proident, sunt in culpa qui </li>
                        </ul>
                    </div>
                </div>

                <div class="flex flex-col md:flex-row md:justify-between md:items-start md:gap-4">
                    <div class="flex-1 md:flex-[1]]">
                        <p class="flex-none m-0">Job Title That is Long</p>
                        <p class="m-0">Company</p>
                        
                    </div>
                    <div class="flex-1 md:flex-[2]">
                        <p class="m-0">Location</p>
                        <p class="m-0">(2020-Present)</p>
                        <ul class="list-disc">
                            <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                    Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
                    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla paria</li>
                            <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                    Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex</li>
                            <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                    Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
                    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
                    Excepteur sint occaecat cupidatat non proident, sunt in culpa qui </li>
                        </ul>
                    </div>
                </div> */}

            </div>
        </>
    )
}