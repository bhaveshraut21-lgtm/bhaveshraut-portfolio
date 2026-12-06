import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_PORTFOLIO_DATA } from '../data/portfolioData';
import {
  AchievementEntry,
  CertificateEntry,
  CommunityEntry,
  EducationEntry,
  ExperienceEntry,
  PortfolioData,
  ProfileConfig,
  ProjectEntry,
  ResumeConfig,
  SkillCategory,
  VerifiedStatsOverrides,
} from '../types/portfolio';

const STORAGE_KEY = 'bhavesh_portfolio_data_v1';
const THEME_STORAGE_KEY = 'bhavesh_portfolio_theme_v1';

export type CustomizeTab =
  | 'profile'
  | 'education'
  | 'skills'
  | 'resume'
  | 'export';

interface PortfolioContextValue {
  data: PortfolioData;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  isEditMode: boolean;
  setIsEditMode: (val: boolean) => void;
  customizeOpen: boolean;
  customizeTab: CustomizeTab;
  openCustomize: (tab?: CustomizeTab) => void;
  closeCustomize: () => void;
  updateProfile: (patch: Partial<ProfileConfig>) => void;
  updateStatsOverrides: (patch: Partial<VerifiedStatsOverrides>) => void;
  updateEducation: (id: string, patch: Partial<EducationEntry>) => void;
  updateSkillCategories: (categories: SkillCategory[]) => void;
  upsertProject: (project: ProjectEntry) => void;
  deleteProject: (id: string) => void;
  upsertExperience: (exp: ExperienceEntry) => void;
  deleteExperience: (id: string) => void;
  upsertCertificate: (cert: CertificateEntry) => void;
  deleteCertificate: (id: string) => void;
  upsertAchievement: (ach: AchievementEntry) => void;
  deleteAchievement: (id: string) => void;
  upsertCommunity: (entry: CommunityEntry) => void;
  deleteCommunity: (id: string) => void;
  updateResume: (patch: Partial<ResumeConfig>) => void;
  resetToDefaults: () => void;
  computedStats: {
    projectsCompleted: number;
    certificationsEarned: number;
    hackathonsParticipated: number;
    eventsAttended: number;
  };
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<PortfolioData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<PortfolioData>;
        return {
          ...DEFAULT_PORTFOLIO_DATA,
          ...parsed,
          profile: {
            ...DEFAULT_PORTFOLIO_DATA.profile,
            ...(parsed.profile ?? {}),
            githubUrl: parsed.profile?.githubUrl || DEFAULT_PORTFOLIO_DATA.profile.githubUrl,
            linkedinUrl:
              parsed.profile?.linkedinUrl || DEFAULT_PORTFOLIO_DATA.profile.linkedinUrl,
            phone: parsed.profile?.phone || DEFAULT_PORTFOLIO_DATA.profile.phone,
          },
          statsOverrides: {
            ...DEFAULT_PORTFOLIO_DATA.statsOverrides,
            ...(parsed.statsOverrides ?? {}),
            projectsCompleted:
              parsed.statsOverrides?.projectsCompleted ??
              DEFAULT_PORTFOLIO_DATA.statsOverrides.projectsCompleted,
            hackathonsParticipated:
              parsed.statsOverrides?.hackathonsParticipated ??
              DEFAULT_PORTFOLIO_DATA.statsOverrides.hackathonsParticipated,
            eventsAttended:
              parsed.statsOverrides?.eventsAttended ??
              DEFAULT_PORTFOLIO_DATA.statsOverrides.eventsAttended,
          },
          resume: {
            ...DEFAULT_PORTFOLIO_DATA.resume,
            ...(parsed.resume ?? {}),
            pdfUrl: parsed.resume?.pdfUrl || DEFAULT_PORTFOLIO_DATA.resume.pdfUrl,
          },
          certifications:
            parsed.certifications && parsed.certifications.length > 0
              ? parsed.certifications.map((cert) => {
                  if (cert.previewImageUrl) return cert;
                  const match = DEFAULT_PORTFOLIO_DATA.certifications.find(
                    (d) => d.id === cert.id || (cert.assetUrl && d.assetUrl === cert.assetUrl)
                  );
                  return match?.previewImageUrl
                    ? { ...cert, previewImageUrl: match.previewImageUrl }
                    : cert;
                })
              : DEFAULT_PORTFOLIO_DATA.certifications,
        };
      }
    } catch {
      // Fall back safely to default data
    }
    return DEFAULT_PORTFOLIO_DATA;
  });

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme;
      }
    } catch {
      // ignore storage errors
    }
    return 'dark';
  });

  const [isEditMode, setIsEditMode] = useState(false);
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [customizeTab, setCustomizeTab] = useState<CustomizeTab>('profile');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Handle quota errors gracefully if large files are uploaded
    }
  }, [data]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const openCustomize = (tab: CustomizeTab = 'profile') => {
    setCustomizeTab(tab);
    setCustomizeOpen(true);
  };

  const closeCustomize = () => setCustomizeOpen(false);

  const updateProfile = (patch: Partial<ProfileConfig>) => {
    setData((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  };

  const updateStatsOverrides = (patch: Partial<VerifiedStatsOverrides>) => {
    setData((prev) => ({
      ...prev,
      statsOverrides: { ...prev.statsOverrides, ...patch },
    }));
  };

  const updateEducation = (id: string, patch: Partial<EducationEntry>) => {
    setData((prev) => ({
      ...prev,
      education: prev.education.map((edu) => (edu.id === id ? { ...edu, ...patch } : edu)),
    }));
  };

  const updateSkillCategories = (categories: SkillCategory[]) => {
    setData((prev) => ({ ...prev, skillCategories: categories }));
  };

  const upsertProject = (project: ProjectEntry) => {
    setData((prev) => {
      const exists = prev.projects.some((p) => p.id === project.id);
      return {
        ...prev,
        projects: exists
          ? prev.projects.map((p) => (p.id === project.id ? project : p))
          : [project, ...prev.projects],
      };
    });
  };

  const deleteProject = (id: string) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  };

  const upsertExperience = (exp: ExperienceEntry) => {
    setData((prev) => {
      const exists = prev.experiences.some((e) => e.id === exp.id);
      return {
        ...prev,
        experiences: exists
          ? prev.experiences.map((e) => (e.id === exp.id ? exp : e))
          : [exp, ...prev.experiences],
      };
    });
  };

  const deleteExperience = (id: string) => {
    setData((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((e) => e.id !== id),
    }));
  };

  const upsertCertificate = (cert: CertificateEntry) => {
    setData((prev) => {
      const exists = prev.certifications.some((c) => c.id === cert.id);
      return {
        ...prev,
        certifications: exists
          ? prev.certifications.map((c) => (c.id === cert.id ? cert : c))
          : [cert, ...prev.certifications],
      };
    });
  };

  const deleteCertificate = (id: string) => {
    setData((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((c) => c.id !== id),
    }));
  };

  const upsertAchievement = (ach: AchievementEntry) => {
    setData((prev) => {
      const exists = prev.achievements.some((a) => a.id === ach.id);
      return {
        ...prev,
        achievements: exists
          ? prev.achievements.map((a) => (a.id === ach.id ? ach : a))
          : [ach, ...prev.achievements],
      };
    });
  };

  const deleteAchievement = (id: string) => {
    setData((prev) => ({
      ...prev,
      achievements: prev.achievements.filter((a) => a.id !== id),
    }));
  };

  const upsertCommunity = (entry: CommunityEntry) => {
    setData((prev) => {
      const exists = prev.community.some((c) => c.id === entry.id);
      return {
        ...prev,
        community: exists
          ? prev.community.map((c) => (c.id === entry.id ? entry : c))
          : [entry, ...prev.community],
      };
    });
  };

  const deleteCommunity = (id: string) => {
    setData((prev) => ({
      ...prev,
      community: prev.community.filter((c) => c.id !== id),
    }));
  };

  const updateResume = (patch: Partial<ResumeConfig>) => {
    setData((prev) => ({
      ...prev,
      resume: { ...prev.resume, ...patch },
    }));
  };

  const resetToDefaults = () => {
    setData(DEFAULT_PORTFOLIO_DATA);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const computedStats = useMemo(() => {
    const completedProjects = data.projects.filter((p) => p.status === 'Completed').length;
    const verifiedCerts = data.certifications.filter((c) => c.verified).length;
    const confirmedHackathons = data.achievements.filter(
      (a) => a.category === 'Hackathons' && a.status === 'Confirmed Completed'
    ).length;
    const confirmedEvents = data.achievements.filter(
      (a) => a.category !== 'Hackathons' && a.status === 'Confirmed Completed'
    ).length;

    return {
      projectsCompleted: data.statsOverrides.projectsCompleted ?? completedProjects,
      certificationsEarned: data.statsOverrides.certificationsEarned ?? verifiedCerts,
      hackathonsParticipated: data.statsOverrides.hackathonsParticipated ?? confirmedHackathons,
      eventsAttended: data.statsOverrides.eventsAttended ?? confirmedEvents,
    };
  }, [data]);

  return (
    <PortfolioContext.Provider
      value={{
        data,
        theme,
        toggleTheme,
        isEditMode,
        setIsEditMode,
        customizeOpen,
        customizeTab,
        openCustomize,
        closeCustomize,
        updateProfile,
        updateStatsOverrides,
        updateEducation,
        updateSkillCategories,
        upsertProject,
        deleteProject,
        upsertExperience,
        deleteExperience,
        upsertCertificate,
        deleteCertificate,
        upsertAchievement,
        deleteAchievement,
        upsertCommunity,
        deleteCommunity,
        updateResume,
        resetToDefaults,
        computedStats,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return ctx;
}
