import { Instagram, Linkedin, Mail, MapPin, Phone, Send, Twitch, Twitter } from "lucide-react"
import { cn } from "@/lib/utils";

export const Contact = () => {

    return <section id="contact" className="py-24 px-4 relative bg-secondary/30">
        <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Get In <span className="text-primary"> Touch</span></h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                Have a project in mind or want to collaborate? Feel free to reach out. I'm always open to discussing new opportunities. 
            </p>
            <div className="grid frid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-8">
                    <h3 className="text-2xl font-semibold mb-6"> Contact information</h3>
                    <div className="space-y-6 justify-center">
                        <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-full bg-primary/10">
                            <Mail className="h-6 w-6 text-primary"></Mail>
                            </div>
                            <div>
                                <h4 className="font-medium">Email</h4>
                                <a href="mailto:amirkjaled@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">amirkjaled@gmail.com</a>
                            </div>
                        </div>
                          <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-full bg-primary/10">
                            <Phone className="h-6 w-6 text-primary"></Phone>
                            </div>
                            <div>
                                <h4 className="font-medium">Phone</h4>
                                <a href="tel:+251982250452" className="text-muted-foreground hover:text-primary transition-colors">+251982250452</a>
                            </div>
                        </div>
                          <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-full bg-primary/10">
                            <MapPin className="h-6 w-6 text-primary"></MapPin>
                            </div>
                            <div>
                                <h4 className="font-medium">Location</h4>
                                <a className="text-muted-foreground hover:text-primary transition-colors">Addis ababa, Ethiopia</a>
                            </div>
                        </div>
                    </div>
                    <div className="pt-8">
                        <h4 className="font-medium mb-4"> Connect with me</h4>
                        <div className="flex space-x-4 justify-center">
                            <a href="#" target="__blank"><Linkedin></Linkedin></a>
                             <a href="#" target="__blank"><Twitter></Twitter></a>
                              <a href="#" target="__blank"><Twitch></Twitch></a>
                               <a href="#" target="__blank"><Instagram></Instagram></a>
                        </div>
                    </div>
                </div>
                <div className="bg-card p-8 rounded-lg shadow-xs">
                    <h3 className="text-2xl font-semibold mb-6"> Send a Message</h3>
                    <form className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium mb-2">Your Name</label>
                            <input type="text" id="name" name="name" required className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary" placeholder="Amir Kalid ..."></input>
                            </div>

                        <form className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium mb-2">Your E-mail</label>
                            <input type="email" id="email" name="email" required className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary" placeholder="abc@gmail.com ..."></input>
                            </div>
                    </form>

                        <form className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium mb-2">Your Message</label>
                            <textarea id="message" name="message" required className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary resize-none" placeholder="Hello i'd like to talk about ..."></textarea>
                            </div>
                    </form>
                     <button type="submit" className={cn("cosmic-button w-full flex items-center justify-center gap-2")}><Send size={16}></Send>Send message</button>
                    </form>
                </div>
            </div>
        </div>
    </section>
}