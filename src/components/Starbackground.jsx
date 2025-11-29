import { useEffect, useState } from "react"

export const Starbackground  = () => {
    const [stars, setStars] = useState([])
    const [meteors, setmeteors] = useState([])
    useEffect(() => {
        generatestars()
        generatemeteors()
        const handleresize = () => {
            generatestars()
        }
        window.addEventListener('resize', handleresize)
        return () => window.removeEventListener("resize", handleresize)
    }, [])

    const generatestars = () => {
        const numberofstars = Math.floor(window.innerWidth * window.innerHeight / 10000) 
         const newStars = []

    for (let i = 0; i < numberofstars; i++)
        newStars.push({
            id: i,
            size: Math.random() * 3 + 1,
            x: Math.random() * 100,
            y: Math.random() * 100,
            opacity: Math.random() * 0.5 + 0.5,
            animationDuratiom: Math.random() * 4 + 2,
        })
        setStars(newStars)

    }
   
     const generatemeteors = () => {
        const numberofmeteors = 5
         const newmeteors = []

    for (let i = 0; i < numberofmeteors; i++)
        newmeteors.push({
            id: i,
            size: Math.random() * 2 + 1,
            x: Math.random() * 100,
            y: Math.random() * 20,
            delay: Math.random() * 15,
            animationDuratiom: Math.random() * 3 + 3,
        })
        setmeteors(newmeteors)

    }
   
    
    

    return <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {stars.map((star) => (
            <div key={star.id} className="star animate-pulse-subtle"
            style={{width: star.size + "px",
                height: star.size + "px",
                left: star.x + "%",
                top: star.y + "%",
                opacity: star.opacity,
                animationDuration: star.animationDuratiom + "s",
            }}
            />
        ))}
        {meteors.map((meteors) => (
            <div key={meteors.id} className="meteor animate-meteor"
            style={{width: meteors.size * 2 + "px",
                height: meteors.size  + "px",
                left: meteors.x + "%",
                top: meteors.y + "%",
                animationDelay: meteors.delay,
                animationDuration: meteors.animationDuratiom + "s",
            }}
            />
        ))}
    </div>
}