import {
  Mail,
  Linkedin,
  Github,
  MessageCircle,
} from "lucide-react";
import { useState } from "react";

const contacts = [
  {
    name: "Email",
    href: "mailto:tanguturunagacharan@gmail.com",
    icon: Mail,
    bg: "bg-orange-500",
    text: "text-white",
    hoverBg: "hover:bg-orange-600",
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/9908153099",
    icon: MessageCircle,
    bg: "bg-white",
    text: "text-black",
    hoverBg: "hover:bg-gray-200",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/tanguturu-naga-charan/",
    icon: Linkedin,
    bg: "bg-green-500",
    text: "text-white",
    hoverBg: "hover:bg-green-600",
  },
  {
    name: "GitHub",
    href: "https://github.com/NagaCharan67",
    icon: Github,
    bg: "bg-blue-600",
    text: "text-white",
    hoverBg: "hover:bg-blue-700",
  },
];

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message submitted!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 px-4 bg-secondary/10">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Get in <span className="text-primary">Touch</span>
        </h2>
        <div className="flex flex-col md:flex-row gap-12 items-start">
          {/* Left: Contact Icons in Row */}
          <div className="flex-1">
            <p className="text-muted-foreground mb-6">
              Reach out or support my work through any of the following:
            </p>
            <div className="flex flex-wrap gap-4">
              {contacts.map(({ name, href, icon: Icon, bg, text, hoverBg }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center space-x-2 px-5 py-3 rounded-full transition ${bg} ${text} ${hoverBg}`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="flex-1 bg-green p-6 rounded-xl shadow-md space-y-4 w-full">
            <h3 className="text-xl font-semibold mb-2">Leave me a message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <textarea
                name="message"
                rows="5"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                className="w-full bg-primary text-black py-2 px-4 rounded-lg hover:bg-primary/90 transition"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
