import {FaGithub, FaLinkedin, } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

export default function About(){
    return (
        <>
            <div class="container mx-auto">
                <h2 class="text-center text-3xl font-bold">About Me</h2>
                <p class="text-left">
                    Hello there! Welcome, I’m Jesus Castro, a senior at USC studying Computer Science with a passion for solving problems and creating positive impact in my community through technology. 
                    My journey in computer science has allowed me to collaborate with other young engineers on meaningful projects that are both innovative and practical.
                    I've grown fond of full-stack development working on projects and taking on many responsibilities within the devleopment process. 
                    Using industry standard frameworks and tools such as React, Ejs, Tailwind, and Postgres I've developed projects such as the National Parks Web App and Ultras. 
                    Thank you for looking through my website and feel free to reach out via email or LinkedIn!
                </p>
                <div className="flex gap-4 mt-4">
                    <a href="mailto:castrogo@usc.edu" rel="noopener noreferrer">
                        <SiGmail className="text-2xl hover:text-gray-700" />
                    </a>
                    <a href="https://github.com/JCastroG03" target="_blank" rel="noopener noreferrer">
                        <FaGithub className="text-2xl hover:text-gray-700" />
                    </a>
                    <a href="https://www.linkedin.com/in/jesus-castro-gonzalez/" target="_blank" rel="noopener noreferrer">
                        <FaLinkedin className="text-2xl text-blue-600 hover:text-blue-800" />
                    </a>
                </div>
            </div>
        </>
    )
}