
import React, { useState, useRef, useEffect } from 'react';

import PayAfterPlacement from './pages/PayAfterPlacement';

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { RecruitmentServices } from './components/RecruitmentServices';
import { TrainingPrograms } from './components/TrainingPrograms';
import { LearningModes } from './components/LearningModes';
import { LearningPathway } from './components/LearningPathway';
import { StudentSuccess } from './components/StudentSuccess';
import { TrustTransparency } from './components/TrustTransparency';
import { CareerPreparation } from './components/CareerPreparation';

import {
  StudentEnquiry,
  StudentEnquiryHandle,
} from './components/StudentEnquiry';

import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { ProgramDetailPage } from './components/ProgramDetailPage';
import { WhatsAppButton } from './components/WhatsAppButton';
import { NoidaTrainingPage } from './components/NoidaTrainingPage';

import {
  StudentStory,
  DEFAULT_STUDENT_STORIES,
} from './utils/studentStories';

const SITE_URL = 'https://hirenestsolutin.com';

export default function App() {
  const enquiryRef = useRef<StudentEnquiryHandle>(null);

  const [stories, setStories] = useState<StudentStory[]>(
    DEFAULT_STUDENT_STORIES
  );

  const [viewingProgramId, setViewingProgramId] = useState<string | null>(
    null
  );

  const [isNoidaPage, setIsNoidaPage] = useState(
    window.location.pathname.replace(/\/$/, '') ===
      '/it-training-in-noida'
  );

  const [isPayAfterPlacementPage, setIsPayAfterPlacementPage] = useState(
    window.location.pathname.replace(/\/$/, '') ===
      '/pay-after-placement'
  );

  // HANDLE PAGE NAVIGATION
  useEffect(() => {
    const handleLocationChange = () => {
      const pathname = window.location.pathname.replace(/\/$/, '');

      setIsNoidaPage(
        pathname === '/it-training-in-noida'
      );

      setIsPayAfterPlacementPage(
        pathname === '/pay-after-placement'
      );
    };

    window.addEventListener('popstate', handleLocationChange);

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  // SEO METADATA
  useEffect(() => {
    const pathname = window.location.pathname.replace(/\/$/, '');

    const isNoida =
      pathname === '/it-training-in-noida';

    const isPayAfterPlacement =
      pathname === '/pay-after-placement';

    const title = isPayAfterPlacement
      ? 'Pay After Placement Training in Noida | HireNest Solution'
      : isNoida
        ? 'IT Training in Noida | HireNest Solution'
        : 'HireNest Solution | Recruitment, Manpower & IT Training';

    const description = isPayAfterPlacement
      ? "Join HireNest Solution for Pay After Placement training in Noida. Learn Data Analytics, Digital Marketing, Full Stack Development and AI with practical training and placement assistance."
      : isNoida
        ? 'Join HireNest Solution for practical IT training, digital marketing courses, project-based learning and career development in Noida.'
        : 'HireNest Solution provides recruitment services, manpower supply, staffing solutions and practical IT training for businesses and learners across India.';

    const canonicalUrl = isPayAfterPlacement
      ? `${SITE_URL}/pay-after-placement`
      : isNoida
        ? `${SITE_URL}/it-training-in-noida`
        : `${SITE_URL}/`;

    document.title = title;

    // META DESCRIPTION
    let metaDescription =
      document.querySelector<HTMLMetaElement>(
        'meta[name="description"]'
      );

    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      document.head.appendChild(metaDescription);
    }

    metaDescription.content = description;

    // META ROBOTS
    let robots =
      document.querySelector<HTMLMetaElement>(
        'meta[name="robots"]'
      );

    if (!robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      document.head.appendChild(robots);
    }

    robots.content = 'index, follow';

    // CANONICAL URL
    let canonical =
      document.querySelector<HTMLLinkElement>(
        'link[rel="canonical"]'
      );

    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }

    canonical.href = canonicalUrl;

    // OPEN GRAPH METADATA
    const updateMeta = (property: string, content: string) => {
      let element = document.querySelector<HTMLMetaElement>(
        `meta[property="${property}"]`
      );

      if (!element) {
        element = document.createElement('meta');
        element.setAttribute('property', property);
        document.head.appendChild(element);
      }

      element.content = content;
    };

    updateMeta('og:title', title);
    updateMeta('og:description', description);
    updateMeta('og:url', canonicalUrl);
    updateMeta('og:type', 'website');
    updateMeta('og:site_name', 'HireNest Solution');

    // TWITTER METADATA
    const updateNameMeta = (name: string, content: string) => {
      let element = document.querySelector<HTMLMetaElement>(
        `meta[name="${name}"]`
      );

      if (!element) {
        element = document.createElement('meta');
        element.name = name;
        document.head.appendChild(element);
      }

      element.content = content;
    };

    updateNameMeta('twitter:card', 'summary_large_image');
    updateNameMeta('twitter:title', title);
    updateNameMeta('twitter:description', description);

  }, [isNoidaPage, isPayAfterPlacementPage]);

  // EXISTING PROGRAM DETAIL HASH HANDLING
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;

      if (hash.startsWith('#program/')) {
        const id = hash.replace('#program/', '');
        setViewingProgramId(id);
      } else if (hash === '#programs-catalog') {
        setViewingProgramId('digital-marketing');
      } else {
        setViewingProgramId(null);
      }
    };

    handleHash();

    window.addEventListener('hashchange', handleHash);

    return () => {
      window.removeEventListener('hashchange', handleHash);
    };
  }, []);

  // SCROLL TO ENQUIRY FORM
  const scrollToEnquiry = () => {
    setTimeout(() => {
      const el = document.getElementById('enquiry');

      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });

        setTimeout(() => {
          enquiryRef.current?.focusForm();
        }, 500);
      }
    }, 50);
  };

  // SELECT TRAINING PROGRAM
  const handleSelectProgram = (programName: string) => {
    setViewingProgramId(null);

    setTimeout(() => {
      enquiryRef.current?.setProgram(programName);
      scrollToEnquiry();
    }, 50);
  };

  // SELECT LEARNING MODE
  const handleSelectMode = (mode: 'Online' | 'Offline') => {
    enquiryRef.current?.setMode(mode);
    scrollToEnquiry();
  };

  // VIEW PROGRAM DETAILS
  const handleViewProgramDetails = (programId: string) => {
    setViewingProgramId(programId);

    window.location.hash = `program/${programId}`;

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // BACK TO HOMEPAGE
  const handleBackToHome = () => {
    setViewingProgramId(null);
    window.location.hash = '';

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // ADD STUDENT STORY
  const handleAddStory = (newStory: StudentStory) => {
    setStories((prev) => [newStory, ...prev]);
  };

  // TOGGLE STUDENT STORY STATUS
  const handleToggleStatus = (id: string) => {
    setStories((prev) =>
      prev.map((story) => {
        if (story.id !== id) return story;

        const willPublish = story.status !== 'published';

        return {
          ...story,
          status: willPublish ? 'published' : 'draft',
          verified: willPublish ? true : story.verified,
        };
      })
    );
  };

  // RESET STUDENT STORIES
  const handleResetStories = () => {
    setStories([]);
  };

  // LOAD SAMPLE VERIFIED STORIES
  const handleLoadSampleVerifiedStory = () => {
    setStories(DEFAULT_STUDENT_STORIES);
  };

  // PAY AFTER PLACEMENT PAGE
  // Separate page with its own Navbar and Footer
  if (isPayAfterPlacementPage) {
    return <PayAfterPlacement />;
  }

  // MAIN WEBSITE
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 selection:bg-blue-100 selection:text-blue-900">

      <Navbar
        onEnquireClick={scrollToEnquiry}
        onProgramsClick={() => {
          if (viewingProgramId) {
            setViewingProgramId(null);

            setTimeout(() => {
              document.getElementById('programs')?.scrollIntoView({
                behavior: 'smooth',
              });
            }, 50);
          }
        }}
      />

      <main className="flex-1">

        {isNoidaPage ? (
          <>
            <NoidaTrainingPage
              onEnquireClick={scrollToEnquiry}
            />

            <div id="enquiry" className="py-10">
              <StudentEnquiry ref={enquiryRef} />
            </div>
          </>
        ) : viewingProgramId ? (
          <ProgramDetailPage
            initialProgramId={viewingProgramId}
            onBackToHome={handleBackToHome}
            onEnquireProgram={handleSelectProgram}
          />
        ) : (
          <>
            <Hero
              onExploreClick={() => {
                document.getElementById('programs')?.scrollIntoView({
                  behavior: 'smooth',
                });
              }}
              onTalkToUsClick={scrollToEnquiry}
            />

            <RecruitmentServices />

            <TrainingPrograms
              onSelectProgram={handleSelectProgram}
              onGetGuidance={scrollToEnquiry}
              onViewProgramDetails={handleViewProgramDetails}
            />

            <LearningModes
              onSelectMode={handleSelectMode}
            />

            <LearningPathway />

            <StudentSuccess
              stories={stories}
              onAddStory={handleAddStory}
              onToggleStatus={handleToggleStatus}
              onResetStories={handleResetStories}
              onLoadSampleVerifiedStory={handleLoadSampleVerifiedStory}
            />

            <TrustTransparency
              onAskQuestion={scrollToEnquiry}
            />

            <CareerPreparation />

            <StudentEnquiry ref={enquiryRef} />

            <FaqSection />
          </>
        )}

      </main>

      <Footer />

      <WhatsAppButton />

    </div>
  );
}
