import { Toggletheme } from "../components/ToggleTheme"
import { Starbackground } from "../components/Starbackground"
import { Navbar } from "../components/Navbar"
import { Hero } from "../components/Hero"
import { About } from "../components/About"
import { Skill } from "../components/Skill"
import { Projects } from "../components/Projects"
import { Contact } from "../components/Contact"
import { Footer } from "../components/Footer"

export const Home = () => {
    return <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        <Toggletheme />
        <Starbackground></Starbackground>
        <Navbar></Navbar>
        <main><Hero></Hero></main>
        <About></About>
        <Skill></Skill>
        <Projects></Projects>
        <Contact></Contact>
        <Footer></Footer>
            
    </div>
}