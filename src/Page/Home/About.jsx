import TitleLine from "../Include/TitleLine";
import ScrollRevealText from "../Shared/ScrollRevealText";

const aboutText =
    "I am a website designer and developer from Dhaka, with a strong focus in Full Stack developer. I love to get new experiences and always learn from my surroundings. You can check it through portfolio section on this website. I looking forward to any opportunities and challenges.";

export default function About() {
    return (
        <div className="sm:py-[100px] py-[60px] px-5 bg-[#171a1d]" id="about_section">
            <div className="max-w-[1280px] mx-auto text-center">
                <h4 className="md:text-[32px]/[100%] text-[38px]/[100%] font-bold mb-5">About Me</h4>
                <TitleLine></TitleLine>
                <ScrollRevealText
                    text={aboutText}
                    sizeClassName="text-[20px] md:text-[38px]"
                />
            </div>
        </div>
    );
}