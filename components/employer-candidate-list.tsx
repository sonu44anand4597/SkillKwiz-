"use client";

import { useState } from "react";
import { Search, MapPin } from "lucide-react";

export default function EmployerCandidateList() {
  const [selectedGender, setSelectedGender] = useState<
    "male" | "female" | "both"
  >("both");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [searchText, setSearchText] = useState("");
  const [locationText, setLocationText] = useState("");
  const [jobFamily, setJobFamily] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({ query: "", location: "", family: "" });

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter((s) => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const candidates = [
    {
      id: 1,
      name: "Demo Candidate A",
      initial: "A",
      company: "Sample Employer",
      skills: ["C#", "Java", "SQL"],
      percentile: 85,
      location: "Bangalore",
      gender: "male" as const,
      jobFamily: "software",
      color: "bg-green-600",
    },
    {
      id: 2,
      name: "Demo Candidate B",
      initial: "B",
      company: "Sample Employer",
      skills: ["Python", "SQL"],
      percentile: 72,
      location: "Bangalore",
      gender: "female" as const,
      jobFamily: "data",
      color: "bg-yellow-600",
    },
    {
      id: 3,
      name: "Demo Candidate C",
      initial: "C",
      company: "Sample Employer",
      skills: ["Java", "SQL"],
      percentile: 78,
      location: "Bangalore",
      gender: "male" as const,
      jobFamily: "software",
      color: "bg-teal-600",
    },
    {
      id: 4,
      name: "Demo Candidate D",
      initial: "D",
      company: "Sample Employer",
      skills: ["Python", "SQL"],
      percentile: 81,
      location: "Bangalore",
      gender: "female" as const,
      jobFamily: "data",
      color: "bg-blue-800",
    },
  ];

  const filteredCandidates = candidates.filter((candidate) => {
    const queryMatches = !appliedFilters.query || `${candidate.name} ${candidate.company} ${candidate.skills.join(" ")}`.toLowerCase().includes(appliedFilters.query);
    const locationMatches = !appliedFilters.location || candidate.location.toLowerCase().includes(appliedFilters.location);
    const familyMatches = !appliedFilters.family || candidate.jobFamily === appliedFilters.family;
    const genderMatches = selectedGender === "both" || candidate.gender === selectedGender;
    const skillsMatch = selectedSkills.length === 0 || selectedSkills.every((skill) => candidate.skills.includes(skill));
    return queryMatches && locationMatches && familyMatches && genderMatches && skillsMatch;
  });

  const downloadReport = (candidate: (typeof candidates)[number]) => {
    const rows = [
      ["SkillKwiz assessment report", "DEMONSTRATION DATA"],
      ["Notice", "Sample data only. This is not a real user's confidential report."],
      ["Candidate", candidate.name],
      ["Company", candidate.company],
      ["Skills", candidate.skills.join("; ")],
      ["Percentile score", String(candidate.percentile)],
      ["Location", candidate.location],
    ];
    const csv = rows
      .map((row) => row.map((value) => `"${value.replace(/"/g, '""')}"`).join(","))
      .join("\r\n");
    const file = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `SkillKwiz-Demo-Report-${candidate.id}.csv`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="text-white">
      {/* Search Bar */}
      <p className="mb-4 text-sm text-blue-100">Demonstration data only — these sample candidates and scores are not real users or assessment results.</p>
      <div className="mb-6 overflow-hidden rounded-2xl bg-[#1a2b4a]">
        <div className="grid grid-cols-1 md:grid-cols-4">
          <div className="flex min-w-0 items-center border-b border-gray-600 px-4 py-3 md:border-b-0 md:border-r">
            <Search className="w-5 h-5 mr-2 text-gray-400" />
            <input
              type="text"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Candidate name or skill"
              className="bg-transparent w-full focus:outline-none text-white"
            />
          </div>
          <div className="flex min-w-0 items-center border-b border-gray-600 px-4 py-3 md:border-b-0 md:border-r">
            <MapPin className="w-5 h-5 mr-2 text-gray-400" />
            <input
              type="text"
              value={locationText}
              onChange={(event) => setLocationText(event.target.value)}
              placeholder="Location"
              className="bg-transparent w-full focus:outline-none text-white"
            />
          </div>
          <div className="flex min-w-0 items-center border-b border-gray-600 px-4 py-3 md:border-b-0 md:border-r">
            <div className="relative w-full">
              <select value={jobFamily} onChange={(event) => setJobFamily(event.target.value)} className="w-full bg-transparent appearance-none focus:outline-none text-white">
                <option value="">Job Family</option>
                <option value="software">Software Development</option>
                <option value="data">Data Science</option>
                <option value="design">Design</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between px-4 py-3">
            <button type="button" onClick={() => { setSearchText(""); setLocationText(""); setJobFamily(""); setSelectedGender("both"); setSelectedSkills([]); setAppliedFilters({ query: "", location: "", family: "" }); }} className="text-white hover:text-gray-300">Clear</button>
            <button type="button" onClick={() => setAppliedFilters({ query: searchText.trim().toLowerCase(), location: locationText.trim().toLowerCase(), family: jobFamily })} className="rounded-full bg-[#00bcd4] px-6 py-2 text-white hover:bg-[#00a5bb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Search
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        {/* Filter Section */}
        <div className="col-span-1">
          <div className="bg-[#4a63b3] rounded-lg overflow-hidden">
            <div className="bg-[#4a63b3] p-4 text-xl font-medium">Filter</div>

            <div className="border-t border-blue-400 p-4">
              <h3 className="text-lg mb-3">Gender</h3>
              <div className="space-y-2">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="male"
                    checked={
                      selectedGender === "male" || selectedGender === "both"
                    }
                    onChange={() => setSelectedGender(selectedGender === "male" ? "both" : "male")}
                    className="w-4 h-4 mr-2"
                  />
                  <label htmlFor="male">Male</label>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="female"
                    checked={
                      selectedGender === "female" || selectedGender === "both"
                    }
                    onChange={() => setSelectedGender(selectedGender === "female" ? "both" : "female")}
                    className="w-4 h-4 mr-2"
                  />
                  <label htmlFor="female">Female</label>
                </div>
              </div>
            </div>

            <div className="border-t border-blue-400 p-4">
              <h3 className="text-lg mb-3">Skills</h3>
              <div className="space-y-2">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="csharp"
                    checked={selectedSkills.includes("C#")}
                    onChange={() => toggleSkill("C#")}
                    className="w-4 h-4 mr-2"
                  />
                  <label htmlFor="csharp">C#</label>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="java"
                    checked={selectedSkills.includes("Java")}
                    onChange={() => toggleSkill("Java")}
                    className="w-4 h-4 mr-2"
                  />
                  <label htmlFor="java">Java</label>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="sql"
                    checked={selectedSkills.includes("SQL")}
                    onChange={() => toggleSkill("SQL")}
                    className="w-4 h-4 mr-2"
                  />
                  <label htmlFor="sql">SQL</label>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="python"
                    checked={selectedSkills.includes("Python")}
                    onChange={() => toggleSkill("Python")}
                    className="w-4 h-4 mr-2"
                  />
                  <label htmlFor="python">Python</label>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Candidate List */}
        <div className="col-span-1 space-y-4 lg:col-span-3">
          {filteredCandidates.map((candidate) => (
            <div key={candidate.id} className="bg-[#4a63b3]/80 rounded-lg p-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-start">
                  <div
                    className={`w-12 h-12 rounded-full ${candidate.color} flex items-center justify-center text-white text-2xl font-bold mr-4`}
                  >
                    {candidate.initial}
                  </div>
                  <div>
                    <h3 className="text-xl font-medium">{candidate.name}</h3>
                    <p className="text-gray-300">{candidate.company}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                      <p className="text-sm">
                        Skills: {candidate.skills.join(", ")}
                      </p>
                      <div className="hidden h-4 border-l border-gray-400 sm:block"></div>
                      <p className="text-sm">
                        Percentile Score: {candidate.percentile}
                      </p>
                      <div className="hidden h-4 border-l border-gray-400 sm:block"></div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        <p className="text-sm">{candidate.location}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <button type="button" onClick={() => downloadReport(candidate)} className="min-h-11 shrink-0 rounded-lg bg-[#00bcd4] px-4 py-2 font-medium text-white hover:bg-[#00a5bb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:self-center">
                  View Report
                </button>
              </div>
            </div>
          ))}
          {filteredCandidates.length === 0 && <p className="rounded-lg bg-[#4a63b3]/80 p-5 text-blue-50">No demo candidates match these filters.</p>}
        </div>
      </div>
    </div>
  );
}
