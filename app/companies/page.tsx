"use client";

import { useState } from "react";
import Link from "next/link";

interface Company {
  id: number;
  name: string;
  logo: string;
  industry: string;
  location: string;
  description: string;
  jobOpenings: number;
  avgRating: number;
  featured: boolean;
  techStack: string[];
  website: string;
}

export default function CompaniesPage() {
  const [selectedIndustry, setSelectedIndustry] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState<string>("");

  // Dummy data for companies
  const companies: Company[] = [
    {
      id: 1,
      name: "TechNova Solutions",
      logo: "🔄",
      industry: "Software Development",
      location: "San Francisco, CA",
      description: "Leading provider of enterprise SaaS solutions with focus on AI and machine learning applications.",
      jobOpenings: 24,
      avgRating: 4.5,
      featured: true,
      techStack: ["React", "Node.js", "Python", "AWS", "MongoDB"],
      website: "https://technova.example.com"
    },
    {
      id: 2,
      name: "DataDynamix",
      logo: "📊",
      industry: "Data Analytics",
      location: "New York, NY",
      description: "Transforming businesses with data-driven insights and advanced analytics platforms.",
      jobOpenings: 18,
      avgRating: 4.3,
      featured: true,
      techStack: ["Python", "SQL", "Tableau", "Spark", "Kafka"],
      website: "https://datadynamix.example.com"
    },
    {
      id: 3,
      name: "CloudCraft Inc",
      logo: "☁️",
      industry: "Cloud Computing",
      location: "Seattle, WA",
      description: "Cloud infrastructure specialists helping businesses scale with AWS, Azure, and GCP solutions.",
      jobOpenings: 15,
      avgRating: 4.7,
      featured: false,
      techStack: ["AWS", "Kubernetes", "Docker", "Terraform", "Go"],
      website: "https://cloudcraft.example.com"
    },
    {
      id: 4,
      name: "SecureShield Systems",
      logo: "🛡️",
      industry: "Cybersecurity",
      location: "Austin, TX",
      description: "Next-generation cybersecurity solutions for enterprise protection and threat intelligence.",
      jobOpenings: 12,
      avgRating: 4.6,
      featured: true,
      techStack: ["Python", "C++", "Linux", "Cryptography", "Network Security"],
      website: "https://secureshield.example.com"
    },
    {
      id: 5,
      name: "FinTech Flow",
      logo: "💸",
      industry: "Financial Technology",
      location: "Chicago, IL",
      description: "Innovative payment solutions and financial technology platforms for modern banking.",
      jobOpenings: 20,
      avgRating: 4.4,
      featured: false,
      techStack: ["Java", "Spring Boot", "React", "PostgreSQL", "Redis"],
      website: "https://fintechflow.example.com"
    },
    {
      id: 6,
      name: "HealthTech Innovations",
      logo: "🏥",
      industry: "Healthcare Technology",
      location: "Boston, MA",
      description: "Digital health solutions and telemedicine platforms improving patient care worldwide.",
      jobOpenings: 16,
      avgRating: 4.8,
      featured: true,
      techStack: ["React Native", "Node.js", "MongoDB", "Python", "Docker"],
      website: "https://healthtech.example.com"
    },
    {
      id: 7,
      name: "EcoTech Solutions",
      logo: "🌱",
      industry: "Clean Technology",
      location: "Portland, OR",
      description: "Sustainable technology solutions for environmental monitoring and green energy.",
      jobOpenings: 8,
      avgRating: 4.2,
      featured: false,
      techStack: ["IoT", "Python", "React", "AWS IoT", "Data Analytics"],
      website: "https://ecotech.example.com"
    },
    {
      id: 8,
      name: "MobileFirst Labs",
      logo: "📱",
      industry: "Mobile Development",
      location: "Miami, FL",
      description: "Award-winning mobile app development studio creating engaging user experiences.",
      jobOpenings: 14,
      avgRating: 4.5,
      featured: false,
      techStack: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase"],
      website: "https://mobilefirst.example.com"
    }
  ];

  const industries = ["all", ...new Set(companies.map(company => company.industry))];

  const filteredCompanies = companies.filter(company => {
    const matchesIndustry = selectedIndustry === "all" || company.industry === selectedIndustry;
    const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         company.techStack.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesIndustry && matchesSearch;
  });

  const featuredCompanies = companies.filter(company => company.featured);

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`text-lg ${
              star <= rating ? "text-yellow-400" : "text-gray-300"
            }`}
          >
            ★
          </span>
        ))}
        <span className="text-sm text-gray-600 ml-1">({rating})</span>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Find Your Dream Company</h1>
              <p className="text-gray-600 mt-2">
                Discover {companies.length} innovative companies hiring now
              </p>
            </div>
            <Link
              href="/profile"
              className="px-6 py-3 bg-gray-900 text-white rounded-lg font-medium hover:bg-black transition-colors"
            >
              Complete Your Profile
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Featured Companies Banner */}
        <div className="mb-12">
          <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl p-8 text-white">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="mb-6 md:mb-0">
                <h2 className="text-2xl font-bold mb-2">Featured Companies</h2>
                <p className="text-blue-100">
                  Top employers actively hiring talent like you
                </p>
              </div>
              <div className="flex space-x-4">
                {featuredCompanies.slice(0, 3).map((company) => (
                  <div
                    key={company.id}
                    className="bg-white/20 backdrop-blur-sm rounded-lg p-3 flex items-center space-x-3"
                  >
                    <div className="text-2xl">{company.logo}</div>
                    <div>
                      <div className="font-semibold text-sm">{company.name}</div>
                      <div className="text-blue-100 text-xs">
                        {company.jobOpenings} openings
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
            <div className="flex flex-wrap gap-3">
              {industries.map((industry) => (
                <button
                  key={industry}
                  onClick={() => setSelectedIndustry(industry)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedIndustry === industry
                      ? "bg-blue-600 text-white"
                      : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"
                  }`}
                >
                  {industry === "all" ? "All Industries" : industry}
                </button>
              ))}
            </div>

            <div className="w-full md:w-64">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search companies or tech..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredCompanies.length} of {companies.length} companies
          </p>
        </div>

        {/* Companies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCompanies.map((company) => (
            <div
              key={company.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-300 overflow-hidden"
            >
              {/* Company Header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white text-xl">
                      {company.logo}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">{company.name}</h3>
                      <p className="text-gray-600 text-sm">{company.industry}</p>
                    </div>
                  </div>
                  {company.featured && (
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full">
                      Featured
                    </span>
                  )}
                </div>
                {renderStars(company.avgRating)}
              </div>

              {/* Company Details */}
              <div className="p-6 space-y-4">
                <div className="flex items-center text-gray-600 text-sm">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {company.location}
                </div>

                <p className="text-gray-700 text-sm leading-relaxed">
                  {company.description}
                </p>

                {/* Tech Stack */}
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {company.techStack.map((tech, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-md font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Job Openings */}
                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="text-sm font-medium text-gray-900">
                      {company.jobOpenings} open positions
                    </span>
                  </div>
                  <div className="flex space-x-2">
                    <button className="px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">
                      View Jobs
                    </button>
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-black transition-colors"
                    >
                      Visit
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredCompanies.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No companies found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search criteria or browse all companies.
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedIndustry("all");
              }}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              View All Companies
            </button>
          </div>
        )}
      </div>
    </div>
  );
}