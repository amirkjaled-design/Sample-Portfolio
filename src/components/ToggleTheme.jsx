import { Sun, Moon } from "lucide-react"
import { useEffect, useState } from "react"

export const Toggletheme = () => {
    const [isDark, setIsDark] = useState(false)
    
    useEffect(() => {
        const stored = localStorage.getItem("theme");
        if (stored === "dark") {
            setIsDark(true)
            document.documentElement.classList.add("dark")
        }else {
             {
              document.documentElement.classList.remove("dark")
              localStorage.setItem("theme", "light")
        }
    } }, []) 

    const toggleTheme = () => {
        if(isDark) {
            document.documentElement.classList.add("dark")
            localStorage.setItem("theme", "dark")
            setIsDark(false)
        }else {
              document.documentElement.classList.remove("dark")
              localStorage.setItem("theme", "light")
              setIsDark(true)
        }
    }

    return <button onClick={toggleTheme} className="fixed max-sm:hidden top-5 right-5 z-50 p-2 rounded-full transition-colors duration-300 focus:outline-hidden">
        {isDark ? (<Sun className="h-6 w-6 text-yellow-300"/>) : (<Moon className="h-6 w-6 text-blue-900"/>)}
    </button>
}