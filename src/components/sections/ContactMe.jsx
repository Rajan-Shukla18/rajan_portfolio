import { Github, Instagram, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { cn } from "../../lib/utils";
import emailjs from 'emailjs-com';
import { useState } from "react";
export const ContactMe = () => {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const SERVICE_ID = "service_onk2n7c";
    const TEMPLATE_ID = "template_5tzx358";
    const PUBLIC_KEY = "Si2NzaIVbvb8uZ1l4";
    const sendEmail = (e) => {
        e.preventDefault();
        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, e.target, PUBLIC_KEY)
            .then(() => { alert("Message sent successfully!"); setFormData({ name: "", email: "", message: "" }); })
            .catch(() => alert("Something went wrong"));
    };
    return (
        <section id="contact" className="py-24 px-4 relative bg-secondary/30">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Let's Build <span className="text-primary">Something Together</span></h2>
                <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">I'm always interested in discussing new projects, internship opportunities, collaborations, and innovative ideas.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-6">
                        <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
                        <div className="space-y-6">
                            <div className="flex items-start space-x-4">
                                <div className="p-3 rounded-full bg-primary/10"><Mail className="h-6 w-6 text-primary" /></div>
                                <div>
                                    <h4 className="font-medium text-left">Email :</h4>
                                    <a href="mailto:rajanshukla88503@gmail.com" className="text-muted-foreground text-left hover:text-primary transition-colors duration-300">rajanshukla88503@gmail.com</a>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4">
                                <div className="p-3 rounded-full bg-primary/10"><Linkedin className="h-6 w-6 text-primary" /></div>
                                <div>
                                    <h4 className="font-medium text-left">LinkedIn :</h4>
                                    <a href="https://www.linkedin.com/in/rajan-shukla-b02467337" target="_blank" rel="noopener noreferrer" className="text-muted-foreground text-left hover:text-primary transition-colors duration-300">Rajan Shukla</a>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4">
                                <div className="p-3 rounded-full bg-primary/10"><Github className="h-6 w-6 text-primary" /></div>
                                <div>
                                    <h4 className="font-medium text-left">GitHub :</h4>
                                    <a href="https://github.com/Rajan-Shukla18" target="_blank" rel="noopener noreferrer" className="text-muted-foreground text-left hover:text-primary transition-colors duration-300">@Rajan-Shukla18</a>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4">
                                <div className="p-3 rounded-full bg-primary/10"><MapPin className="h-6 w-6 text-primary" /></div>
                                <div>
                                    <h4 className="font-medium text-left">Location :</h4>
                                    <span className="text-muted-foreground text-left block">Kalyan, Maharashtra, India</span>
                                </div>
                            </div>
                        </div>
                        <div className="pt-8 text-left">
                            <h4 className="font-medium mb-4">Connect With Me</h4>
                            <div className="flex space-x-4">
                                <a className="hover:text-primary transition-colors duration-300" target="_blank" rel="noopener noreferrer" href="https://github.com/Rajan-Shukla18"><Github /></a>
                                <a className="hover:text-primary transition-colors duration-300" target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/rajan-shukla-b02467337"><Linkedin /></a>
                                <a className="hover:text-primary transition-colors duration-300" target="_blank" rel="noopener noreferrer" href="https://instagram.com/rajan_08here"><Instagram /></a>
                            </div>
                        </div>
                    </div>
                    <div className="bg-card p-8 rounded-lg shadow-xs">
                        <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>
                        <form onSubmit={sendEmail} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium mb-2 text-left" htmlFor="name">Your Name</label>
                                <input type="text" id="name" name="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary" placeholder="Your Name..." />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2 text-left" htmlFor="email">Your Email</label>
                                <input type="email" id="email" name="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary" placeholder="xyz@gmail.com" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2 text-left" htmlFor="message">Your Message</label>
                                <textarea id="message" name="message" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} required className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary resize-none" placeholder="Hello! I'd like to talk about Project Details / Regarding Job/Internships ..." />
                            </div>
                            <button type="submit" className={cn("cosmic-button w-full flex items-center justify-center gap-2")}>Send Message <Send size={16} /></button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};