import profilepic from "../assets/images/ProfilePic.JPG"
import headshot from "../assets/images/Headshot.jpeg"

export default function Header(){
    return(
        <>
            <div class="container mx-auto pt-4 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
                <div>
                    <h1 class="text-left text-5xl md:text-6xl font-bold mb-6"> Jesus Castro Gonzalez</h1>
                    <h2 class="text-left text-3xl font-bold ">Computer Science @ University of Southern California</h2>
                    <span className="text-left text-lg pt-4"> 
                        I want to help the community through technology and innovation!
                    </span>
                </div>

                <div>
                    <div class="w-[200px] h-[200px] bg-gray-300 flex items-center justify-center text-gray-600">
                        <img
                            src={ headshot }
                            alt="Profile Picture"
                            class="object-cover" 
                        />
                    </div>
                </div>
            </div>
        </>
    )
}