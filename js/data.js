/* All site content lives here, taken from the CV. Edit this file to update the site. */
window.CV = {
  name: "Adrien Diaz",
  role: "Computer science student, minoring in artificial intelligence",
  location: "Sioux City, Iowa",
  email: "ad0033@morningside.edu",
  github: "https://github.com/adrien1709",

  about: [
    "I'm a sophomore studying computer science with a minor in artificial intelligence at Morningside University. I build in Python: a ski-day route planner on real mountain data, a tennis bracket predictor built on ATP results, a prototype assistant for drafting clinical notes and an adventure game.",
    "Tennis taught me most of what I know about working with people. I've played since I was seven, worked as a ball kid at Roland-Garros, and spent years running the ball kid team at a tournament in Bordeaux. I bring that same teamwork, discipline and reliability to my work."
  ],
  interests: "Tennis, skiing, travel, aviation and sports",

  facts: [
    { value: "3.838", label: "GPA at Morningside University" },
    { value: "2×", label: "Dean's List, Fall 2025 and Spring 2026" },
    { value: "2029", label: "Expected graduation" },
    { value: "2025–", label: "Morningside University tennis team" }
  ],

  experience: [
    {
      when: "2024",
      role: "Versatile employee, 2-week internship",
      org: "Monsieur T-Shirt",
      place: "Lormont, France",
      points: ["Worked at a company that customizes items such as clothing and mugs."]
    },
    {
      when: "2023",
      role: "Ball kid",
      org: "Roland-Garros (French Open)",
      place: "Paris, France",
      points: [
        "Worked for three weeks as part of a team in a professional environment at a Grand Slam tournament.",
        "Developed teamwork, discipline and reliability."
      ]
    },
    {
      when: "Yearly",
      role: "Ball kid, then ball kid supervisor",
      org: "Challenger 175 tournament, Primrose",
      place: "Bordeaux, France",
      points: [
        "One week each year: ball kid from age 10 to 13, then supervised and guided the ball kid team from age 14 to 16.",
        "Learned punctuality, respect and discipline."
      ]
    }
  ],

  education: [
    {
      when: "2025–2029",
      school: "Morningside University",
      place: "Sioux City, Iowa",
      degree: "Bachelor's in Computer Science, minor in Artificial Intelligence",
      points: ["GPA 3.838", "Dean's List, Fall 2025 and Spring 2026", "Expected graduation 2029"]
    },
    {
      when: "2025",
      school: "Lycée Le Mirail",
      place: "Bordeaux, France",
      degree: "Baccalauréat (French high school diploma), specialties in Mathematics and Computer Science (NSI)",
      points: ["Graduated with honors"]
    }
  ],

  skills: [
    { group: "Programming", items: ["Python", "Git and GitHub", "Google Colab"] },
    { group: "AI and data", items: ["Large language models", "Prompt engineering", "Hugging Face Transformers", "LLM evaluation (ROUGE)", "pandas", "Streamlit"] },
    { group: "Algorithms", items: ["Dynamic programming", "Genetic algorithms", "Dijkstra", "Kosaraju", "Greedy heuristics"] },
    { group: "Fields of study", items: ["Computer science", "Artificial intelligence", "Mathematics"] },
    { group: "Languages", items: ["French, fluent", "English, fluent", "Spanish, basic"] },
    { group: "Working style", items: ["Teamwork", "Team supervision", "Discipline", "Reliability", "Punctuality"] }
  ],

  projects: [
    {
      title: "Planning a Ski Day",
      context: "CSCI 310 final project",
      featured: true,
      text: "Given a ski area, a starting base and a time budget, this Python program finds the route that skis the most different runs and still gets back to the base on time. It works on real lift and run data for two Pyrenees ski areas: La Mongie (17 runs) and the wider Grand Tourmalet (34 runs).",
      points: [
        "Turns OpenSkiMap / OpenStreetMap data into a directed graph of runs and lifts, timed from run difficulty and lift waits.",
        "Kosaraju's algorithm checks which parts of the area can reach each other; Dijkstra reduces the map to a table of travel times.",
        "An exact dynamic-programming solver (Held-Karp style) gives the true best route on La Mongie in about a second.",
        "A greedy method and a genetic algorithm handle Grand Tourmalet, which is too large to solve exactly."
      ],
      results: {
        title: "Runs skied in 4 hours on Grand Tourmalet",
        rows: [{ label: "Genetic algorithm", value: 18 }, { label: "Greedy", value: 15 }],
        max: 34,
        note: "On La Mongie the genetic algorithm matched the exact optimum at every budget from 1 to 4 hours."
      },
      tags: ["Python", "Dynamic programming", "Genetic algorithm", "Graph algorithms", "OpenStreetMap"],
      link: { href: "https://github.com/adrien1709/Planning-a-ski-day", label: "View on GitHub" },
      art: "ski"
    },
    {
      title: "ATP Tournament Bracket Predictor",
      context: "CSCI 202 final group project, 2026",
      text: "A Python application that predicts ATP tournament brackets from real 2025 ATP match data, using a weighted prediction algorithm.",
      tags: ["Python", "Real match data", "Team project"],
      art: "bracket"
    },
    {
      title: "Clinical Note Drafting Assistant",
      context: "AI prototype",
      featured: true,
      text: "Drafts a clinical note from the transcript of a doctor-patient visit, using the ACI-Bench dataset and Qwen2.5-3B-Instruct, an open-source LLM from Hugging Face. Every note is a draft for a clinician to review, and any fact the assistant cannot find in the conversation is flagged.",
      points: [
        "Cleans the visit transcripts and standardizes the note section titles across the dataset.",
        "Extracts the medical facts of each visit as structured JSON, then writes each section separately from those facts, guided by an example from the training set. Sections with no facts are skipped instead of invented.",
        "Checks every fact in the draft against the transcript, including doses and measurements, and flags it as unsupported or contradicted.",
        "Compares two prompt versions on 10 validation visits, then evaluates against a one-prompt baseline on 40 test visits: ROUGE, completeness, fact precision and recall, and generation time.",
        "Includes a fairness check by patient gender and age, and a Streamlit interface showing the transcript, draft and flagged facts side by side."
      ],
      tags: ["Python", "LLMs", "Hugging Face Transformers", "Prompt engineering", "pandas", "Streamlit"],
      link: { href: "https://colab.research.google.com/drive/1GGGYHqRCMpZ8A2nN4nZ8zNN1Vf_6UDLL", label: "Open the notebook in Colab" },
      art: "note"
    },
    {
      title: "Adventure Video Game",
      context: "Final-year high school group project, 2025",
      text: "Designed and developed an adventure video game in Python as part of a team.",
      tags: ["Python", "Game design", "Team project"],
      art: "map"
    }
  ]
};
