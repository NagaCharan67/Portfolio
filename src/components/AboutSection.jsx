// src/components/AboutSection.jsx
import { Code, Database, Server, Globe } from "lucide-react";

export const AboutSection = () => {
  const highlights = [
    {
      icon: Code,
      title: "Ml Engineer",
      desc: "Python • Java • Numpy • Pandas • Pytorch • Matplotlib • Seaborn • React",
    },
    {
      icon: Database,
      title: "Software & Tools",
      desc: "HTML5 • CSS • MySQL • PowerBI • Tableau • SQL",
    },
    {
      icon: Server,
      title: "Core Concepts",
      desc: "Object-Oriented Programming • Data Structures and Algorithms • Software Development Lifecyle • File Uploads  • PDF Generation",
    },
    {
      icon: Globe,
      title: "Tools & Platforms",
      desc: "GitHub • Google Colab • VS Code • Jupyter Notebook",
    },
  ];

  return (
    <section id="about" className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-5xl text-center md:text-left">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          About <span className="text-primary">Me</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-muted-foreground">
              I’m an aspiring ML Engineer with hands-on experience in LLM, NLP, and Data Analysis. Currently in Final Year of B.Tech in DS at Mohan Babu University with CGPA of 9.38
            </p>
            <p className="text-muted-foreground">
              I am currently pursuing a Bachelor's degree in Computer Science at MBU. Alongside my academics, I developed a strong interest in the fields of deep learning, machine learning, and data analysis. To strengthen my foundational skills, I focused on data structures and algorithms, object-oriented programming (OOP), and programming languages like Python and Java. I also studied statistics to deepen my theoretical understanding of machine learning concepts.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {highlights.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="bg-card/90 backdrop-blur-lg p-6 rounded-2xl shadow-md hover:shadow-lg transition"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">
                        {item.title}
                      </h4>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
