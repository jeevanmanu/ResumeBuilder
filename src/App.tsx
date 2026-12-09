
import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  FileText, User, Briefcase, GraduationCap,
  Code, FolderKanban, Download, Plus, Trash2,
  Sparkles, CheckCircle2, Menu, X, RotateCcw,
  Save, Award, Mail, Phone, MapPin, ChevronRight, Upload
} from "lucide-react";

type Experience = {
  company: string;
  role: string;
  duration: string;
  description: string;
};

type Education = {
  college: string;
  degree: string;
  year: string;
  grade: string;
};

type Project = {
  name: string;
  tech: string;
  description: string;
};

type Resume = {
  name: string;
  role: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: string[];
  projects: Project[];
  certifications: string;
  photo: string;
};

const initialData: Resume = {
  name: "Jeevan B Prahladh",
  role: "Python & AI-Integrated Web Developer",
  email: "jeevanbprahladh@gmail.com",
  phone: "+91 8075589769",
  location: "Coimbatore, India",
  linkedin: "linkedin.com/in/jeevan-b-528293378",
  github: "github.com/jeevanmanu",
  summary:
    "Motivated Computer Science graduate with knowledge of Python, React, TypeScript and web development. Interested in building scalable applications and integrating modern technologies to solve real-world problems.",
  experience: [
    {
      company: "Techolas Technologies",
      role: "Python Development Intern",
      duration: "15-Day Internship",
      description:
        "Worked on Python programming concepts, application development and practical coding exercises.",
    },
  ],
  education: [
    {
      college: "Nehru Arts and Science College",
      degree: "B.Sc. Computer Science",
      year: "2023 - 2026",
      grade: "Undergraduate",
    },
  ],
  skills: [
    "Python",
    "React",
    "TypeScript",
    "JavaScript",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "Django",
    "PostgreSQL",
    "Git & GitHub",
  ],
  projects: [
    {
      name: "StudyBuddyFinder",
      tech: "React, TypeScript, Tailwind CSS, Supabase",
      description:
        "A web application designed to help students connect with study partners and collaborate.",
    },
  ],
  certifications:
    "Machine Learning with Python - IBM\nFoundations of Cybersecurity - Google\nIntroduction to MongoDB - MongoDB",
  photo: "",
};

const sections = [
  { id: "personal", label: "Personal Details", icon: User },
  { id: "summary", label: "Professional Summary", icon: FileText },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "skills", label: "Skills", icon: Code },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "certifications", label: "Certifications", icon: Award },

];

const templateOptions = [
  { id: "modern", name: "Modern", description: "Clean layout with a bold accent", preview: "border-t-4 border-violet-500" },
  { id: "classic", name: "Classic", description: "Traditional, centered and formal", preview: "border-t-4 border-slate-500" },
  { id: "minimal", name: "Minimal", description: "Simple typography and whitespace", preview: "border-t-4 border-gray-400" },
  { id: "executive", name: "Executive", description: "Confident style for experienced roles", preview: "border-t-4 border-emerald-600" },
  { id: "creative", name: "Creative", description: "Distinctive color and visual hierarchy", preview: "border-t-4 border-rose-500" },
  { id: "tech", name: "Tech", description: "Modern format for technology roles", preview: "border-t-4 border-cyan-500" },
  { id: "elegant", name: "Elegant", description: "Refined typography with warm accents", preview: "border-t-4 border-amber-500" },
  { id: "professional", name: "Professional", description: "Polished navy layout for corporate and technical roles", preview: "border-t-4 border-blue-900" },
];

const templateTheme: Record<string, { accentText: string; accentBorder: string; sectionBorder: string; skill: string; font: string; header: string }> = {
  modern: { accentText: "text-violet-700", accentBorder: "border-violet-600", sectionBorder: "border-violet-200", skill: "bg-violet-50 text-violet-800", font: "font-sans", header: "text-left" },
  classic: { accentText: "text-gray-700", accentBorder: "border-gray-800", sectionBorder: "border-gray-300", skill: "bg-gray-100 text-gray-700", font: "font-serif", header: "text-center" },
  minimal: { accentText: "text-slate-700", accentBorder: "border-slate-300", sectionBorder: "border-gray-200", skill: "bg-gray-50 text-gray-700", font: "font-sans", header: "text-left" },
  executive: { accentText: "text-emerald-800", accentBorder: "border-emerald-700", sectionBorder: "border-emerald-200", skill: "bg-emerald-50 text-emerald-900", font: "font-serif", header: "text-left" },
  creative: { accentText: "text-rose-700", accentBorder: "border-rose-600", sectionBorder: "border-rose-200", skill: "bg-rose-50 text-rose-800", font: "font-sans", header: "text-left" },
  tech: { accentText: "text-cyan-800", accentBorder: "border-cyan-600", sectionBorder: "border-cyan-200", skill: "bg-cyan-50 text-cyan-900", font: "font-mono", header: "text-left" },
  elegant: { accentText: "text-amber-800", accentBorder: "border-amber-600", sectionBorder: "border-amber-200", skill: "bg-amber-50 text-amber-900", font: "font-serif", header: "text-center" },
  professional: { accentText: "text-blue-950", accentBorder: "border-blue-900", sectionBorder: "border-blue-200", skill: "bg-blue-50 text-blue-950", font: "font-sans", header: "text-left" },
};

const inputClass =
  "w-full rounded-lg border border-white/10 bg-[#111520] px-3 py-2.5 text-sm text-white placeholder:text-gray-600 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20";

const labelClass =
  "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-400";

function App() {
  const [resume, setResume] = useState<Resume>(() => {
    try {
      const saved = localStorage.getItem("ai-resume-data");
      return saved ? { ...initialData, ...JSON.parse(saved) } : initialData;
    } catch {
      return initialData;
    }
  });

  const [active, setActive] = useState("personal");
  const [template, setTemplate] = useState(() => localStorage.getItem("ai-resume-template") || "modern");
  const selectedTheme = templateTheme[template] || templateTheme.modern;

  useEffect(() => {
    localStorage.setItem("ai-resume-template", template);
  }, [template]);
  const [skillInput, setSkillInput] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [saved, setSaved] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setSaved(false);

    const timer = window.setTimeout(() => {
      localStorage.setItem("ai-resume-data", JSON.stringify(resume));
      setSaved(true);
    }, 500);

    return () => window.clearTimeout(timer);
  }, [resume]);

  const update = (key: keyof Resume, value: string | string[]) => {
    setResume((prev) => ({ ...prev, [key]: value }));
  };

  const updateArray = (
    key: "experience" | "education" | "projects",
    index: number,
    field: string,
    value: string
  ) => {
    setResume((prev) => {
      if (key === "experience") {
        return {
          ...prev,
          experience: prev.experience.map((item, i) =>
            i === index ? { ...item, [field]: value } : item
          ),
        };
      }
      if (key === "education") {
        return {
          ...prev,
          education: prev.education.map((item, i) =>
            i === index ? { ...item, [field]: value } : item
          ),
        };
      }
      return {
        ...prev,
        projects: prev.projects.map((item, i) =>
          i === index ? { ...item, [field]: value } : item
        ),
      };
    });
  };

  const addItem = (key: "experience" | "education" | "projects") => {
    const defaults = {
      experience: {
        company: "",
        role: "",
        duration: "",
        description: "",
      },
      education: {
        college: "",
        degree: "",
        year: "",
        grade: "",
      },
      projects: {
        name: "",
        tech: "",
        description: "",
      },
    };

    setResume((prev) => {
      if (key === "experience") {
        return { ...prev, experience: [...prev.experience, defaults.experience] };
      }
      if (key === "education") {
        return { ...prev, education: [...prev.education, defaults.education] };
      }
      return { ...prev, projects: [...prev.projects, defaults.projects] };
    });
  };

  const removeItem = (
    key: "experience" | "education" | "projects",
    index: number
  ) => {
    setResume((prev) => {
      if (key === "experience") {
        return { ...prev, experience: prev.experience.filter((_, i) => i !== index) };
      }
      if (key === "education") {
        return { ...prev, education: prev.education.filter((_, i) => i !== index) };
      }
      return { ...prev, projects: prev.projects.filter((_, i) => i !== index) };
    });
  };

  const addSkill = () => {
    const skill = skillInput.trim();

    if (!skill) return;

    if (
      !resume.skills.some(
        (s) => s.toLowerCase() === skill.toLowerCase()
      )
    ) {
      update("skills", [...resume.skills, skill]);
    }

    setSkillInput("");
  };

  const checklist = useMemo(() => [
    { label: "Full name", detail: "Add your name as it appears professionally.", section: "personal", done: Boolean(resume.name.trim()) },
    { label: "Valid email address", detail: "Use an email address employers can contact.", section: "personal", done: Boolean(resume.email.includes("@") && resume.email.includes(".")) },
    { label: "Phone number", detail: "Add a reachable contact number.", section: "personal", done: Boolean(resume.phone.trim()) },
    { label: "Professional title", detail: "State the role you are targeting.", section: "personal", done: Boolean(resume.role.trim()) },
    { label: "Professional summary", detail: "Aim for at least 80 characters with relevant strengths.", section: "summary", done: resume.summary.trim().length >= 80 },
    { label: "Experience", detail: "Add an internship, job or practical experience with details.", section: "experience", done: resume.experience.some((item) => Boolean(item.company.trim() && item.role.trim() && item.description.trim())) },
    { label: "Education", detail: "Include your institution and qualification.", section: "education", done: resume.education.some((item) => Boolean(item.college.trim() && item.degree.trim())) },
    { label: "Relevant skills", detail: "Add at least five skills related to your target role.", section: "skills", done: resume.skills.filter((skill) => skill.trim()).length >= 5 },
    { label: "Projects", detail: "Show at least one project and explain what it does.", section: "projects", done: resume.projects.some((item) => Boolean(item.name.trim() && item.description.trim())) },
    { label: "Certifications", detail: "List relevant courses, certificates or achievements.", section: "certifications", done: Boolean(resume.certifications.trim()) },
  ], [resume]);

  const ats = useMemo(() => {
    const completed = checklist.filter((item) => item.done).length;
    return Math.round((completed / checklist.length) * 100);
  }, [checklist]);

  const optionalChecklist = [
    { label: "Profile photo", done: Boolean(resume.photo), detail: "Optional — add a professional headshot." },
    { label: "LinkedIn profile", done: Boolean(resume.linkedin.trim()), detail: "Optional — add your LinkedIn URL." },
    { label: "GitHub profile", done: Boolean(resume.github.trim()), detail: "Optional — useful for technical roles." },
  ];

  const handlePhotoUpload = (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setMessage("Please choose an image file (JPG, PNG or WebP).");
      return;
    }
    if (file.size > 1.5 * 1024 * 1024) {
      setMessage("Please choose an image smaller than 1.5 MB so it can be saved safely in your browser.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        update("photo", reader.result);
        setMessage("Profile photo added to your resume.");
      }
    };
    reader.onerror = () => setMessage("Could not read this image. Please try another file.");
    reader.readAsDataURL(file);
  };

  const improveSummary = () => {
    const role = resume.role || "Professional";
    const skills = resume.skills.slice(0, 5).join(", ");

    if (!skills) {
      setMessage("Add skills first to generate a useful summary.");
      return;
    }

    update(
      "summary",
      `Motivated ${role} with practical knowledge of ${skills}. Experienced in developing projects, solving technical problems and applying modern development practices. Passionate about continuous learning and creating effective, user-focused software solutions.`
    );

    setMessage(
      "Suggested summary added. Review and customize it!"
    );
  };

  const reset = () => {
    if (window.confirm("Reset your resume to the sample data?")) {
      setResume(initialData);
      setTemplate("modern");
      setMessage("Resume reset successfully.");
    }
  };

  const exportPDF = () => {
    window.print();
  };

  const renderEditor = () => {
    switch (active) {
      case "personal":
        return (
          <div className="space-y-5">
            <div className="rounded-xl border border-white/10 bg-[#111520] p-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                {resume.photo ? (
                  <img src={resume.photo} alt="Profile preview" className="h-20 w-20 rounded-full border-2 border-violet-400/60 object-cover" />
                ) : (
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-dashed border-white/20 bg-white/5 text-2xl font-bold text-gray-500">
                    {(resume.name.trim().charAt(0) || "?").toUpperCase()}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-white">Profile photo <span className="font-normal text-gray-500">(optional)</span></p>
                  <p className="mt-1 text-xs leading-5 text-gray-500">Upload a clear, professional headshot. JPG, PNG or WebP · up to 1.5 MB.</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-violet-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-violet-500">
                      <Upload size={14} /> Upload photo
                      <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={(event) => { handlePhotoUpload(event.target.files?.[0]); event.currentTarget.value = ""; }} />
                    </label>
                    {resume.photo && <button type="button" onClick={() => update("photo", "")} className="rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-gray-300 hover:bg-white/5">Remove photo</button>}
                  </div>
                </div>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["name", "Full Name"],
                ["role", "Professional Title"],
                ["email", "Email Address"],
                ["phone", "Phone Number"],
                ["location", "Location"],
                ["linkedin", "LinkedIn URL"],
                ["github", "GitHub URL"],
              ].map(([key, label]) => (
                <div key={key}>
                  <label className={labelClass}>{label}</label>
                  <input
                    className={inputClass}
                    value={resume[key as keyof Resume] as string}
                    onChange={(e) =>
                      update(key as keyof Resume, e.target.value)
                    }
                    placeholder={label}
                  />
                </div>
              ))}
            </div>
          </div>
        );

      case "summary":
        return (
          <div>
            <label className={labelClass}>
              Professional Summary
            </label>

            <textarea
              rows={7}
              className={inputClass}
              value={resume.summary}
              onChange={(e) => update("summary", e.target.value)}
              placeholder="Describe your professional background..."
            />

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-gray-500">
                {resume.summary.length} characters
              </span>

              <button
                onClick={improveSummary}
                className="flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold hover:bg-violet-500"
              >
                <Sparkles size={16} />
                Generate suggestion
              </button>
            </div>
          </div>
        );

      case "experience":
        return (
          <div className="space-y-4">
            {resume.experience.map((item, i) => (
              <div
                key={i}
                className="rounded-xl border border-white/10 bg-[#111520] p-4"
              >
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-semibold">
                    Experience {i + 1}
                  </h3>

                  <button
                    onClick={() => removeItem("experience", i)}
                    className="text-red-400"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    ["role", "Job Title"],
                    ["company", "Company"],
                    ["duration", "Duration"],
                  ].map(([field, label]) => (
                    <div key={field}>
                      <label className={labelClass}>
                        {label}
                      </label>

                      <input
                        className={inputClass}
                        value={item[field as keyof Experience]}
                        onChange={(e) =>
                          updateArray(
                            "experience",
                            i,
                            field,
                            e.target.value
                          )
                        }
                      />
                    </div>
                  ))}
                </div>

                <label className={labelClass + " mt-3"}>
                  Description
                </label>

                <textarea
                  rows={3}
                  className={inputClass}
                  value={item.description}
                  onChange={(e) =>
                    updateArray(
                      "experience",
                      i,
                      "description",
                      e.target.value
                    )
                  }
                />
              </div>
            ))}

            <AddButton
              onClick={() => addItem("experience")}
              text="Add Experience"
            />
          </div>
        );

      case "education":
        return (
          <div className="space-y-4">
            {resume.education.map((item, i) => (
              <div
                key={i}
                className="rounded-xl border border-white/10 bg-[#111520] p-4"
              >
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-semibold">
                    Education {i + 1}
                  </h3>

                  <button
                    onClick={() => removeItem("education", i)}
                    className="text-red-400"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    ["college", "Institution"],
                    ["degree", "Degree / Course"],
                    ["year", "Year"],
                    ["grade", "Grade / Result"],
                  ].map(([field, label]) => (
                    <div key={field}>
                      <label className={labelClass}>
                        {label}
                      </label>

                      <input
                        className={inputClass}
                        value={item[field as keyof Education]}
                        onChange={(e) =>
                          updateArray(
                            "education",
                            i,
                            field,
                            e.target.value
                          )
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <AddButton
              onClick={() => addItem("education")}
              text="Add Education"
            />
          </div>
        );

      case "skills":
        return (
          <div>
            <label className={labelClass}>
              Add Technical / Professional Skills
            </label>

            <div className="flex gap-2">
              <input
                className={inputClass}
                placeholder="Example: React JS"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" && addSkill()
                }
              />

              <button
                onClick={addSkill}
                className="rounded-lg bg-violet-600 px-4"
              >
                <Plus size={20} />
              </button>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {resume.skills.map((skill, i) => (
                <span
                  key={i}
                  className="flex items-center gap-2 rounded-lg border border-violet-500/20 bg-violet-500/10 px-3 py-2 text-sm text-violet-200"
                >
                  {skill}

                  <button
                    onClick={() =>
                      update(
                        "skills",
                        resume.skills.filter((_, j) => i !== j)
                      )
                    }
                  >
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>

            <p className="mt-4 text-xs text-gray-500">
              Press Enter or click + to add a skill.
            </p>
          </div>
        );

      case "projects":
        return (
          <div className="space-y-4">
            {resume.projects.map((item, i) => (
              <div
                key={i}
                className="rounded-xl border border-white/10 bg-[#111520] p-4"
              >
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-semibold">
                    Project {i + 1}
                  </h3>

                  <button
                    onClick={() => removeItem("projects", i)}
                    className="text-red-400"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                {[
                  ["name", "Project Name"],
                  ["tech", "Technologies Used"],
                ].map(([field, label]) => (
                  <div key={field} className="mb-3">
                    <label className={labelClass}>
                      {label}
                    </label>

                    <input
                      className={inputClass}
                      value={item[field as keyof Project]}
                      onChange={(e) =>
                        updateArray(
                          "projects",
                          i,
                          field,
                          e.target.value
                        )
                      }
                    />
                  </div>
                ))}

                <label className={labelClass}>
                  Project Description
                </label>

                <textarea
                  rows={3}
                  className={inputClass}
                  value={item.description}
                  onChange={(e) =>
                    updateArray(
                      "projects",
                      i,
                      "description",
                      e.target.value
                    )
                  }
                />
              </div>
            ))}

            <AddButton
              onClick={() => addItem("projects")}
              text="Add Project"
            />
          </div>
        );

      case "certifications":
        return (
          <div>
            <label className={labelClass}>
              Certifications and Achievements
            </label>

            <textarea
              rows={8}
              className={inputClass}
              value={resume.certifications}
              onChange={(e) =>
                update("certifications", e.target.value)
              }
              placeholder="Enter each certification on a new line..."
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#090b12]">
      <header className="no-print sticky top-0 z-30 border-b border-white/10 bg-[#0d1019]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[70px] max-w-[1600px] items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-violet-600 p-2.5">
              <FileText size={21} />
            </div>

            <div>
              <h1 className="font-bold tracking-tight">
                Resume<span className="text-violet-400">AI</span>
              </h1>
              <p className="text-[10px] text-gray-500">
                SMART RESUME BUILDER
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            <a href="#builder" className="rounded-lg px-3 py-2 text-sm text-gray-300 transition hover:bg-white/5 hover:text-white">Builder</a>
            <a href="#templates" className="rounded-lg px-3 py-2 text-sm text-gray-300 transition hover:bg-white/5 hover:text-white">Templates</a>
            <a href="#guide" className="rounded-lg px-3 py-2 text-sm text-gray-300 transition hover:bg-white/5 hover:text-white">Resume guide</a>
          </nav>

          <div className="hidden items-center gap-2 text-xs text-gray-400 sm:flex">
            <Save
              size={14}
              className={saved ? "text-green-400" : "text-yellow-400"}
            />
            {saved ? "All changes saved" : "Saving changes..."}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={reset}
              className="hidden items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-gray-300 hover:bg-white/5 sm:flex"
            >
              <RotateCcw size={15} />
              Reset
            </button>

            <button
              onClick={exportPDF}
              className="flex items-center gap-2 rounded-lg bg-violet-600 px-3 py-2.5 text-sm font-semibold hover:bg-violet-500 sm:px-4"
            >
              <Download size={16} />
              <span className="hidden sm:inline">Export PDF</span>
              <span className="sm:hidden">Export</span>
            </button>

            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="ml-1 rounded-lg border border-white/10 p-2 lg:hidden"
            >
              {mobileMenu ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {mobileMenu && (
        <nav className="no-print sticky top-[70px] z-20 flex flex-wrap gap-2 border-b border-white/10 bg-[#0d1019] px-4 py-3 lg:hidden" aria-label="Mobile navigation">
          <a onClick={() => setMobileMenu(false)} href="#builder" className="rounded-lg px-3 py-2 text-sm text-gray-300 hover:bg-white/5">Builder</a>
          <a onClick={() => setMobileMenu(false)} href="#templates" className="rounded-lg px-3 py-2 text-sm text-gray-300 hover:bg-white/5">Templates</a>
          <a onClick={() => setMobileMenu(false)} href="#guide" className="rounded-lg px-3 py-2 text-sm text-gray-300 hover:bg-white/5">Resume guide</a>
        </nav>
      )}

      <main id="builder" className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 lg:py-10">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
            CREATE YOUR FUTURE
          </p>

          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
            Build your professional resume.
          </h2>

          <p className="mt-2 text-sm text-gray-400">
            Complete your details and see your resume update instantly.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[220px_minmax(320px,1fr)_minmax(360px,1fr)]">
          <aside
            className={`${mobileMenu ? "block" : "hidden"
              } no-print rounded-xl border border-white/10 bg-[#0e121c] p-3 lg:sticky lg:top-24 lg:block`}
          >
            <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-widest text-gray-500">
              RESUME SECTIONS
            </p>

            <nav className="space-y-1">
              {sections.map((section) => {
                const Icon = section.icon;

                return (
                  <button
                    key={section.id}
                    onClick={() => {
                      setActive(section.id);
                      setMobileMenu(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition ${active === section.id
                      ? "bg-violet-600/15 font-semibold text-violet-300"
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                      }`}
                  >
                    <Icon size={17} />
                    {section.label}

                    {active === section.id && (
                      <ChevronRight size={15} className="ml-auto" />
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="mt-6 rounded-xl border border-violet-500/20 bg-violet-500/5 p-3">
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold">
                <Sparkles size={16} className="text-violet-400" />
                Resume Assistant
              </div>

              <p className="text-xs leading-5 text-gray-400">
                Use writing suggestions and the ATS checklist to improve your resume.
              </p>

              <button
                onClick={() => setActive("summary")}
                className="mt-3 text-xs font-semibold text-violet-300"
              >
                Improve summary →
              </button>
            </div>
          </aside>

          <section className="no-print min-w-0 rounded-xl border border-white/10 bg-[#0e121c] p-4 sm:p-5">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs text-violet-400">
                  RESUME EDITOR
                </p>

                <h3 className="mt-1 text-lg font-bold">
                  {sections.find((s) => s.id === active)?.label}
                </h3>
              </div>

              <span className="rounded-lg bg-white/5 px-3 py-2 text-xs text-gray-400">
                Step {sections.findIndex((s) => s.id === active) + 1}/7
              </span>
            </div>

            {renderEditor()}

            {message && (
              <div className="mt-4 rounded-lg border border-violet-500/20 bg-violet-500/10 p-3 text-xs text-violet-200">
                {message}
              </div>
            )}

            <div className="mt-7 flex justify-between border-t border-white/10 pt-4">
              <button
                disabled={sections.findIndex((s) => s.id === active) === 0}
                onClick={() =>
                  setActive(
                    sections[sections.findIndex((s) => s.id === active) - 1].id
                  )
                }
                className="rounded-lg border border-white/10 px-4 py-2 text-sm text-gray-300 disabled:opacity-30"
              >
                Previous
              </button>

              <button
                disabled={sections.findIndex((s) => s.id === active) === 6}
                onClick={() =>
                  setActive(
                    sections[sections.findIndex((s) => s.id === active) + 1].id
                  )
                }
                className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold disabled:opacity-30"
              >
                Next Section
              </button>
            </div>
          </section>

          <section id="templates" className="min-w-0 scroll-mt-28">
            <div className="no-print mb-4">
              <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-violet-400">Choose a design</p>
                  <h3 className="mt-1 text-lg font-bold">Resume templates</h3>
                  <p className="mt-1 text-xs text-gray-500">Select a style. Your content stays the same.</p>
                </div>
                <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs text-violet-300">{templateOptions.find((item) => item.id === template)?.name || "Modern"} selected</span>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">
                {templateOptions.map((option) => (
                  <button key={option.id} type="button" onClick={() => setTemplate(option.id)} aria-pressed={template === option.id}
                    className={`group rounded-xl border p-3 text-left transition ${template === option.id ? "border-violet-500 bg-violet-500/10 ring-1 ring-violet-500/30" : "border-white/10 bg-[#0e121c] hover:border-white/25 hover:bg-white/[0.04]"}`}>
                    <div className={`mb-3 h-16 overflow-hidden rounded-md bg-white p-2 shadow-sm ${option.preview}`}>
                      <div className="mb-1.5 h-1.5 w-2/3 rounded bg-gray-800" />
                      <div className="mb-2 h-1 w-1/2 rounded bg-gray-300" />
                      <div className="mb-1 h-1 w-full rounded bg-gray-200" />
                      <div className="mb-1 h-1 w-5/6 rounded bg-gray-200" />
                      <div className="mt-2 h-1 w-1/3 rounded bg-gray-400" />
                    </div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-semibold text-white">{option.name}</span>
                      {template === option.id && <CheckCircle2 size={14} className="shrink-0 text-violet-400" />}
                    </div>
                    <p className="mt-1 text-[10px] leading-relaxed text-gray-500">{option.description}</p>
                  </button>
                ))}
              </div>
            </div>

            <div
              id="resume-paper"
              className={`mx-auto min-h-[650px] w-full max-w-[550px] overflow-hidden rounded-lg bg-white p-6 text-gray-800 shadow-2xl sm:p-8 ${selectedTheme.font} ${template === "professional" ? "border-t-[10px] border-t-blue-950" : ""}`}
            >
              <div
                className={`border-b-2 pb-4 ${selectedTheme.accentBorder} ${selectedTheme.header}`}
              >
                {resume.photo && (
                  <img
                    src={resume.photo}
                    alt={`${resume.name || "Resume"} profile`}
                    className={`mb-2 h-20 w-20 object-cover ${template === "professional" ? "float-right ml-4 rounded-lg border-2 border-blue-900/20" : "rounded-full border-2 border-gray-200"} ${template === "classic" || template === "elegant" ? "mx-auto" : ""}`}
                  />
                )}
                <h1 className="text-2xl font-extrabold tracking-tight text-gray-900">
                  {resume.name || "Your Name"}
                </h1>

                <p className={`mt-1 text-sm font-semibold ${selectedTheme.accentText}`}>
                  {resume.role || "Professional Title"}
                </p>

                <div
                  className={`mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-gray-600 ${template === "classic" || template === "elegant" ? "justify-center" : ""
                    }`}
                >
                  {resume.email && (
                    <span className="flex items-center gap-1">
                      <Mail size={10} />
                      {resume.email}
                    </span>
                  )}

                  {resume.phone && (
                    <span className="flex items-center gap-1">
                      <Phone size={10} />
                      {resume.phone}
                    </span>
                  )}

                  {resume.location && (
                    <span className="flex items-center gap-1">
                      <MapPin size={10} />
                      {resume.location}
                    </span>
                  )}
                </div>

                <div
                  className={`mt-1 flex flex-wrap gap-3 text-[10px] text-violet-700 ${template === "classic" || template === "elegant" ? "justify-center" : ""
                    }`}
                >
                  {resume.linkedin && (
                    <span className="flex items-center gap-1">
                      <span className="font-bold">in</span>
                      {resume.linkedin}
                    </span>
                  )}

                  {resume.github && (
                    <span className="flex items-center gap-1">
                      <span className="font-bold">GH</span>
                      {resume.github}
                    </span>
                  )}
                </div>
              </div>

              {resume.summary && (
                <ResumeSection title="PROFESSIONAL SUMMARY" template={template}>
                  <p className="text-[11px] leading-[1.7] text-gray-700">
                    {resume.summary}
                  </p>
                </ResumeSection>
              )}

              {resume.experience.length > 0 && (
                <ResumeSection title="WORK EXPERIENCE" template={template}>
                  {resume.experience.map((item, i) => (
                    <div key={i} className="mb-3">
                      <div className="flex justify-between gap-2">
                        <h4 className="text-xs font-bold text-gray-900">
                          {item.role}
                        </h4>

                        <span className="text-[10px] text-gray-500">
                          {item.duration}
                        </span>
                      </div>

                      <p className={`text-[11px] font-semibold ${selectedTheme.accentText}`}>
                        {item.company}
                      </p>

                      <p className="mt-1 whitespace-pre-line text-[10px] leading-[1.6] text-gray-700">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </ResumeSection>
              )}

              {resume.education.length > 0 && (
                <ResumeSection title="EDUCATION" template={template}>
                  {resume.education.map((item, i) => (
                    <div key={i} className="mb-2">
                      <div className="flex justify-between gap-2">
                        <h4 className="text-xs font-bold text-gray-900">
                          {item.degree}
                        </h4>

                        <span className="text-[10px] text-gray-500">
                          {item.year}
                        </span>
                      </div>

                      <p className="text-[11px] text-gray-700">
                        {item.college}
                      </p>

                      {item.grade && (
                        <p className="text-[10px] text-gray-500">
                          {item.grade}
                        </p>
                      )}
                    </div>
                  ))}
                </ResumeSection>
              )}

              {resume.skills.length > 0 && (
                <ResumeSection title="TECHNICAL SKILLS" template={template}>
                  <div className="flex flex-wrap gap-1.5">
                    {resume.skills.map((skill, i) => (
                      <span
                        key={i}
                        className={`rounded px-2 py-1 text-[10px] ${selectedTheme.skill}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </ResumeSection>
              )}

              {resume.projects.length > 0 && (
                <ResumeSection title="PROJECTS" template={template}>
                  {resume.projects.map((item, i) => (
                    <div key={i} className="mb-2">
                      <h4 className="text-xs font-bold text-gray-900">
                        {item.name}
                      </h4>

                      <p className={`text-[10px] font-semibold ${selectedTheme.accentText}`}>
                        {item.tech}
                      </p>

                      <p className="mt-1 text-[10px] leading-[1.6] text-gray-700">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </ResumeSection>
              )}

              {resume.certifications.trim() && (
                <ResumeSection title="CERTIFICATIONS" template={template}>
                  <ul className="list-disc space-y-1 pl-4 text-[10px] leading-relaxed text-gray-700">
                    {resume.certifications
                      .split("\n")
                      .filter(Boolean)
                      .map((cert, i) => (
                        <li key={i}>{cert}</li>
                      ))}
                  </ul>
                </ResumeSection>
              )}
            </div>

            <div id="guide" className="no-print mt-5 scroll-mt-28 rounded-xl border border-white/10 bg-[#0e121c] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Resume completeness
                  </p>

                  <h3 className="mt-1 text-xl font-bold">
                    {ats}%
                  </h3>
                </div>

                <div className="relative flex h-14 w-14 items-center justify-center rounded-full border-4 border-violet-500/30">
                  <span className="text-sm font-bold text-violet-300">
                    {ats}
                  </span>
                </div>
              </div>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-violet-500 transition-all"
                  style={{ width: `${ats}%` }}
                />
              </div>

              <div className="mb-3 mt-4 flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-gray-300">Resume checklist</p>
                <span className="text-[10px] text-gray-500">Click an item to edit it</span>
              </div>

              <div className="space-y-1.5">
                {checklist.map((item) => (
                  <button key={item.label} type="button" onClick={() => setActive(item.section)} className="flex w-full items-start gap-2 rounded-lg p-2 text-left transition hover:bg-white/5">
                    <CheckCircle2 size={15} className={`mt-0.5 shrink-0 ${item.done ? "text-emerald-400" : "text-gray-600"}`} />
                    <span className="min-w-0 flex-1">
                      <span className={`block text-xs font-medium ${item.done ? "text-gray-200" : "text-gray-400"}`}>{item.label}</span>
                      <span className="mt-0.5 block text-[10px] leading-4 text-gray-600">{item.detail}</span>
                    </span>
                    <span className={`text-[10px] font-semibold ${item.done ? "text-emerald-400" : "text-amber-400"}`}>{item.done ? "Done" : "Missing"}</span>
                  </button>
                ))}
              </div>

              <div className="my-4 border-t border-white/10" />
              <p className="mb-2 text-xs font-semibold text-gray-300">Optional enhancements</p>
              <div className="space-y-1.5">
                {optionalChecklist.map((item) => (
                  <div key={item.label} className="flex items-start gap-2 rounded-lg px-2 py-1.5">
                    <CheckCircle2 size={14} className={`mt-0.5 shrink-0 ${item.done ? "text-emerald-400" : "text-gray-600"}`} />
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-gray-300">{item.label}</span>
                      <span className="block text-[10px] text-gray-600">{item.detail}</span>
                    </span>
                    <span className={`text-[10px] ${item.done ? "text-emerald-400" : "text-gray-500"}`}>{item.done ? "Added" : "Optional"}</span>
                  </div>
                ))}
              </div>

              <p className="mt-3 text-[10px] text-gray-600">
                This is a local content-completeness estimate, not a real ATS compatibility score. A photo is optional and does not affect the percentage.
              </p>
            </div>
          </section>
        </div>
      </main>

      <footer className="no-print border-t border-white/10 py-5 text-center text-xs text-gray-600">
        ResumeAI · Built with React, TypeScript & Tailwind CSS
      </footer>
    </div>
  );
}

function AddButton({
  onClick,
  text,
}: {
  onClick: () => void;
  text: string;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-violet-500/40 py-3 text-sm font-semibold text-violet-300 hover:bg-violet-500/10"
    >
      <Plus size={17} />
      {text}
    </button>
  );
}

function ResumeSection({
  title,
  template,
  children,
}: {
  title: string;
  template: string;
  children: ReactNode;
}) {
  const theme = templateTheme[template] || templateTheme.modern;
  return (
    <section className="mt-4">
      <h2
        className={`mb-2 border-b pb-1 text-[11px] font-extrabold tracking-wider text-gray-900 ${theme.sectionBorder}`}
      >
        {title}
      </h2>

      {children}
    </section>
  );
}

export default App;
