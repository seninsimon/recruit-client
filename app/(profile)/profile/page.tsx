"use client";

import { useState, useRef } from "react";

interface MediaFile {
  file: File;
  type: 'image' | 'video';
  preview: string;
}

export default function ProfileSetupPage() {
  const [skills, setSkills] = useState<string[]>([]);
  const [languages, setLanguages] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [languageInput, setLanguageInput] = useState("");
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [mediaFiles, setMediaFiles] = useState<MediaFile[]>([]);
  const [formData, setFormData] = useState({
    fullName: "",
    qualification: "",
    graduationYear: "",
    githubProfile: "",
    portfolioLink: "",
    about: ""
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mediaInputRef = useRef<HTMLInputElement>(null);

  // Validation rules
  const validateField = (name: string, value: string): string => {
    switch (name) {
      case 'fullName':
        return value.trim().length < 2 ? 'Full name must be at least 2 characters' : '';
      case 'graduationYear':
        const year = parseInt(value);
        return isNaN(year) || year < 1900 || year > new Date().getFullYear() + 5 
          ? 'Please enter a valid graduation year' : '';
      case 'githubProfile':
        return value && !value.match(/^https?:\/\/github\.com\/[a-zA-Z0-9-]+$/) 
          ? 'Please enter a valid GitHub profile URL' : '';
      case 'portfolioLink':
        return value && !value.match(/^https?:\/\//) 
          ? 'Please enter a valid URL' : '';
      default:
        return '';
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleAddSkill = () => {
    const trimmedSkill = skillInput.trim();
    if (trimmedSkill && !skills.includes(trimmedSkill)) {
      setSkills([...skills, trimmedSkill]);
      setSkillInput("");
    }
  };

  const handleAddLanguage = () => {
    const trimmedLanguage = languageInput.trim();
    if (trimmedLanguage && !languages.includes(trimmedLanguage)) {
      setLanguages([...languages, trimmedLanguage]);
      setLanguageInput("");
    }
  };

  const handleProfileImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setErrors(prev => ({ ...prev, profileImage: 'Please select an image file' }));
        return;
      }
      
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        setErrors(prev => ({ ...prev, profileImage: 'Image size should be less than 5MB' }));
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target?.result as string);
        setErrors(prev => ({ ...prev, profileImage: '' }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleMediaUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    files.forEach(file => {
      if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
        setErrors(prev => ({ 
          ...prev, 
          mediaFiles: 'Please select only image or video files' 
        }));
        return;
      }

      if (file.size > 10 * 1024 * 1024) { // 10MB limit
        setErrors(prev => ({ 
          ...prev, 
          mediaFiles: 'File size should be less than 10MB' 
        }));
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const mediaFile: MediaFile = {
          file,
          type: file.type.startsWith('image/') ? 'image' : 'video',
          preview: e.target?.result as string
        };
        setMediaFiles(prev => [...prev, mediaFile]);
        setErrors(prev => ({ ...prev, mediaFiles: '' }));
      };
      reader.readAsDataURL(file);
    });
  };

  const removeMediaFile = (index: number) => {
    setMediaFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all fields
    const newErrors: Record<string, string> = {};
    
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key as keyof typeof formData]);
      if (error) newErrors[key] = error;
    });

    if (!profileImage) {
      newErrors.profileImage = 'Profile image is required';
    }

    if (skills.length === 0) {
      newErrors.skills = 'At least one skill is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Prepare data for submission
    const submissionData = {
      ...formData,
      skills,
      languages,
      profileImage, // Base64 string - in production, upload to S3 first
      mediaFiles // Array of base64 strings - upload to S3 in production
    };

    console.log('Submission data:', submissionData);
    
    // TODO: Upload to backend with fetch/axios + token
    // TODO: Upload files to S3 and store URLs instead of base64
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Complete Your Profile
          </h1>
          <p className="text-gray-600">
            Build your professional presence and showcase your achievements
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Profile Picture Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Profile Picture
            </h2>
            
            <div className="flex flex-col sm:flex-row items-center gap-6">
              {/* Profile Image Preview */}
              <div className="shrink-0">
                <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg overflow-hidden bg-gray-100">
                  {profileImage ? (
                    <img 
                      src={profileImage} 
                      alt="Profile preview" 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>

              {/* Upload Controls */}
              <div className="flex-1 space-y-4">
                <div>
                  <input 
                    ref={fileInputRef}
                    type="file" 
                    accept="image/*"
                    onChange={handleProfileImageChange}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-sm"
                  >
                    {profileImage ? 'Change Photo' : 'Upload Photo'}
                  </button>
                  <p className="text-sm text-gray-500 mt-2">
                    Recommended: Square image, at least 400x400 pixels
                  </p>
                  {errors.profileImage && (
                    <p className="text-sm text-red-600 mt-1">{errors.profileImage}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Personal Info */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Personal Information
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input 
                      type="text" 
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      className={`border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.fullName ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Your full name"
                    />
                    {errors.fullName && (
                      <p className="text-sm text-red-600 mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Qualification
                      </label>
                      <select 
                        value={formData.qualification}
                        onChange={(e) => handleInputChange('qualification', e.target.value)}
                        className="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Select qualification</option>
                        <option value="B.Tech">B.Tech</option>
                        <option value="MCA">MCA</option>
                        <option value="BSc Computer Science">BSc Computer Science</option>
                        <option value="Diploma in CS">Diploma in CS</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Graduation Year
                      </label>
                      <input 
                        type="number" 
                        value={formData.graduationYear}
                        onChange={(e) => handleInputChange('graduationYear', e.target.value)}
                        placeholder="2024"
                        className={`border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                          errors.graduationYear ? 'border-red-500' : 'border-gray-300'
                        }`}
                      />
                      {errors.graduationYear && (
                        <p className="text-sm text-red-600 mt-1">{errors.graduationYear}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Links Section */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Online Presence
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      GitHub Profile
                    </label>
                    <input 
                      type="url" 
                      value={formData.githubProfile}
                      onChange={(e) => handleInputChange('githubProfile', e.target.value)}
                      className={`border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.githubProfile ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="https://github.com/yourusername"
                    />
                    {errors.githubProfile && (
                      <p className="text-sm text-red-600 mt-1">{errors.githubProfile}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Portfolio / Resume Link
                    </label>
                    <input 
                      type="url" 
                      value={formData.portfolioLink}
                      onChange={(e) => handleInputChange('portfolioLink', e.target.value)}
                      className={`border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.portfolioLink ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="https://yourportfolio.link"
                    />
                    {errors.portfolioLink && (
                      <p className="text-sm text-red-600 mt-1">{errors.portfolioLink}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Skills & Media */}
            <div className="space-y-6">
              {/* Skills Section */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Skills *
                </label>
                <div className="flex gap-2 mb-3">
                  <input 
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    className="border border-gray-300 rounded-lg p-3 flex-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="React, Node, SQL..."
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                  />
                  <button 
                    type="button" 
                    onClick={handleAddSkill} 
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                  >
                    Add
                  </button>
                </div>

                <div className={`flex flex-wrap gap-2 min-h-[60px] p-2 border rounded-lg ${
                  errors.skills ? 'border-red-500 bg-red-50' : 'border-gray-200 bg-gray-50'
                }`}>
                  {skills.map((s, index) => (
                    <span 
                      key={index} 
                      className="px-3 py-2 bg-blue-100 text-blue-800 rounded-lg text-sm font-medium flex items-center gap-2"
                    >
                      {s}
                      <button
                        type="button"
                        onClick={() => setSkills(skills.filter((_, i) => i !== index))}
                        className="text-blue-600 hover:text-blue-800 text-xs"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                  {skills.length === 0 && (
                    <span className="text-gray-400 text-sm">No skills added yet</span>
                  )}
                </div>
                {errors.skills && (
                  <p className="text-sm text-red-600 mt-1">{errors.skills}</p>
                )}
              </div>

              {/* Languages Section */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Languages Known
                </label>
                <div className="flex gap-2 mb-3">
                  <input 
                    value={languageInput}
                    onChange={(e) => setLanguageInput(e.target.value)}
                    className="border border-gray-300 rounded-lg p-3 flex-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="English, Hindi, Malayalam..."
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddLanguage())}
                  />
                  <button 
                    type="button" 
                    onClick={handleAddLanguage} 
                    className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
                  >
                    Add
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 min-h-[60px] p-2 border border-gray-200 rounded-lg bg-gray-50">
                  {languages.map((l, index) => (
                    <span 
                      key={index} 
                      className="px-3 py-2 bg-green-100 text-green-800 rounded-lg text-sm font-medium flex items-center gap-2"
                    >
                      {l}
                      <button
                        type="button"
                        onClick={() => setLanguages(languages.filter((_, i) => i !== index))}
                        className="text-green-600 hover:text-green-800 text-xs"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                  {languages.length === 0 && (
                    <span className="text-gray-400 text-sm">No languages added yet</span>
                  )}
                </div>
              </div>

              {/* Media Upload Section */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Showcase Your Work
                </h2>
                
                <div className="space-y-4">
                  <input 
                    ref={mediaInputRef}
                    type="file" 
                    multiple
                    accept="image/*,video/*"
                    onChange={handleMediaUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => mediaInputRef.current?.click()}
                    className="w-full px-6 py-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 transition-colors text-gray-600 hover:text-blue-600"
                  >
                    <div className="flex flex-col items-center">
                      <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      <span>Upload Certificates, Projects, or Videos</span>
                      <span className="text-sm text-gray-500 mt-1">Images or videos up to 10MB each</span>
                    </div>
                  </button>

                  {errors.mediaFiles && (
                    <p className="text-sm text-red-600">{errors.mediaFiles}</p>
                  )}

                  {/* Media Preview Grid */}
                  {mediaFiles.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4">
                      {mediaFiles.map((media, index) => (
                        <div key={index} className="relative group">
                          {media.type === 'image' ? (
                            <img 
                              src={media.preview} 
                              alt={`Preview ${index + 1}`}
                              className="w-full h-24 object-cover rounded-lg"
                            />
                          ) : (
                            <video 
                              src={media.preview}
                              className="w-full h-24 object-cover rounded-lg"
                            />
                          )}
                          <button
                            type="button"
                            onClick={() => removeMediaFile(index)}
                            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* About Section */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  About You
                </label>
                <textarea 
                  rows={4}
                  value={formData.about}
                  onChange={(e) => handleInputChange('about', e.target.value)}
                  className="border border-gray-300 rounded-lg p-4 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Tell about yourself, your strengths, career goals, and what you're passionate about..."
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <button
              type="submit"
              className="w-full bg-gray-900 hover:bg-black text-white py-4 rounded-lg font-semibold text-lg transition-colors shadow-md"
            >
              Save Profile & Continue
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}