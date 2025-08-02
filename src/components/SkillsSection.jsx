import React, { useState } from "react";
import github from "@/assets/icons/github.png"; // Make sure this path is correct

const skills = [
  // Languages
  {
    name: "Python",
    category: "language",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  {
    name: "Java",
    category: "language",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  },
  {
    name: "C++",
    category: "language",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
  },
  {
    name: "SQL",
    category: "language",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  },

  // ML & Data Tools
  {
    name: "TensorFlow",
    category: "ml",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
  },
  {
    name: "PyTorch",
    category: "ml",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",
  },
  {
    name: "Scikit-learn",
    category: "ml",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg",
  },
  {
    name: "NumPy",
    category: "ml",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg",
  },
  {
    name: "Pandas",
    category: "ml",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
  },
  {
    name: "Matplotlib",
    category: "ml",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg",
  },
  {
    name: "Hugging Face",
    category: "ml",
    icon: "https://huggingface.co/front/assets/huggingface_logo-noborder.svg",
  },
  {
    name: "Power BI",
    category: "ml",
    icon: "https://cdn.worldvectorlogo.com/logos/power-bi-1.svg",
  },
  {
    name: "Streamlit",
    category: "ml",
    icon:
      "https://streamlit.io/images/brand/streamlit-logo-secondary-colormark-darktext.png",
  },

  // Tools
  {
    name: "GitHub",
    category: "tools",
    icon: github,
  },
  {
    name: "Docker",
    category: "tools",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  {
    name: "Jupyter",
    category: "tools",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg",
  },
  {
    name: "VS Code",
    category: "tools",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
  },
];

const categories = ["all", "language", "ml", "tools"];

export const SkillsSection = () => {
  const [active, setActive] = useState("all");
  const [showAll, setShowAll] = useState(false);

  const filtered = active === "all" ? skills : skills.filter((s) => s.category === active);
  const shown = !showAll && active === "all" ? filtered.slice(0, 6) : filtered;

  return (
    <section className="py-16 px-4 bg-gray-100">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">
          My <span className="text-blue-500">Skills</span>
        </h2>

        {/* Category Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActive(cat);
                setShowAll(false);
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                active === cat ? "bg-blue-500 text-white" : "bg-white border text-gray-600"
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {shown.map((skill) => (
            <div
              key={skill.name}
              className="flex flex-col items-center p-4 bg-white rounded-xl shadow hover:shadow-md transition"
            >
              {skill.icon ? (
                <img
                  src={skill.icon}
                  alt={skill.name}
                  className="w-10 h-10 object-contain mb-2"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.parentNode.innerHTML += `<div class="w-10 h-10 flex items-center justify-center bg-gray-200 rounded-full text-sm font-bold">${skill.name.charAt(0)}</div>`;
                  }}
                />
              ) : (
                <div className="w-10 h-10 flex items-center justify-center bg-gray-200 rounded-full text-sm font-bold mb-2">
                  {skill.name.charAt(0)}
                </div>
              )}
              <span className="text-sm text-center font-medium">{skill.name}</span>
            </div>
          ))}
        </div>

        {/* Show More/Less */}
        {active === "all" && filtered.length > 6 && (
          <div className="text-center mt-8">
            <button
              onClick={() => setShowAll(!showAll)}
              className="text-blue-500 underline text-sm"
            >
              {showAll ? "Show Less" : `Show All (${filtered.length - 6} more)`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
