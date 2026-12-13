import { Link } from "react-router-dom";
import TitleLine from "../Include/TitleLine";
import project1 from "../../assets/Procus-Creative-Agency.png"
import project2 from "../../assets/Vite-Apps.png"
import project3 from "../../assets/Vite-React4.png"
import project4 from "../../assets/Ftontend-Starter.png"
import project5 from "../../assets/Bistro-Boss-Home.png"
import project6 from "../../assets/Rove-Creative-Agency.png"
import ProjectSlider from "./ProjectSlider";

export default function Project() {
    return (
        <div className="md:py-[60px] py-[40px]" id="projects_section">
            <div className="container-sm px-[20px] md:px-0">
                
                <ProjectSlider></ProjectSlider>
            </div>
        </div>
    )
} 