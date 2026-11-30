/*
From Uiverse.io by arthur_6104 - https://uiverse.io/arthur_6104/grumpy-pug-86
MIT License, Copyright (c) arthur_6104 (Arthur Feltz)
*/

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { ProjectItem } from '../data/projects';
import { MOTION_EASE } from '../animations/motionConfig';

interface TinyBrowserWidgetProps {
  project: ProjectItem;
  reducedMotion?: boolean;
  onOpenDetails: (project: ProjectItem) => void;
  className?: string;
}

function getBrowserDisplayUrl(project: ProjectItem): string {
  if (project.website) {
    try {
      const url = new URL(project.website);
      return `${url.hostname}${url.pathname === '/' ? '' : url.pathname}`;
    } catch {
      return project.website;
    }
  }
  if (project.sourceCode) {
    try {
      const url = new URL(project.sourceCode);
      return `${url.hostname}${url.pathname}`;
    } catch {
      return project.sourceCode;
    }
  }
  return `${project.name.toLowerCase().replace(/\s+/g, '')}.io`;
}

function getProjectViewportBg(projectId: string): string {
  switch (projectId) {
    case 'cybercouncil':
      return '#F4F7FB';
    case 'secops-desk':
      return '#FFFFFF';
    case 'log-analyzer':
      return '#FFFFFF';
    default:
      return '#FFFFFF';
  }
}

export default function TinyBrowserWidget({
  project,
  reducedMotion = false,
  onOpenDetails,
  className = '',
}: TinyBrowserWidgetProps) {
  const [isStarred, setIsStarred] = useState(false);
  const displayUrl = getBrowserDisplayUrl(project);
  const viewportBg = getProjectViewportBg(project.id);

  return (
    <div
      className={`uiverse-browser group relative flex flex-col w-full overflow-hidden text-left ${className}`}
    >
      {/* Top Chrome Tab Bar */}
      <div className="tabs-head shrink-0">
        <div className="tabs">
          <div className="tab-open">
            <div className="rounded-l">
              <div className="mask-round" />
            </div>
            <span title={project.name}>{project.name}</span>
            <div
              role="button"
              tabIndex={0}
              className="close-tab"
              onClick={(e) => {
                e.stopPropagation();
                onOpenDetails(project);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.stopPropagation();
                  onOpenDetails(project);
                }
              }}
              title="Inspect project breakdown"
              aria-label="Close tab"
            >
              ✕
            </div>
            <div className="rounded-r">
              <div className="mask-round" />
            </div>
          </div>
        </div>

        {/* Window Controls */}
        <div className="window-opt">
          <button type="button" aria-label="Minimize window">
            -
          </button>
          <button
            type="button"
            aria-label="Maximize window"
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetails(project);
            }}
          >
            □
          </button>
          <button
            type="button"
            className="window-close"
            aria-label="Close window"
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetails(project);
            }}
          >
            ✕
          </button>
        </div>
      </div>

      {/* Browser Navigation Toolbar (overlaps tab bottom cleanly) */}
      <div className="head-browser shrink-0">
        <button type="button" aria-label="Back">
          ←
        </button>
        <button type="button" disabled aria-label="Forward">
          →
        </button>

        <input
          type="text"
          readOnly
          placeholder="Search Google or type URL"
          value={displayUrl}
          aria-label="URL address"
          onClick={(e) => (e.target as HTMLInputElement).select()}
        />

        <button
          type="button"
          aria-label="Browser menu"
          onClick={(e) => {
            e.stopPropagation();
            onOpenDetails(project);
          }}
        >
          ⋮
        </button>

        <button
          type="button"
          className={`star ${isStarred ? 'active' : ''}`}
          aria-label="Bookmark page"
          onClick={(e) => {
            e.stopPropagation();
            setIsStarred((prev) => !prev);
          }}
        >
          {isStarred ? '★' : '✰'}
        </button>
      </div>

      {/* Main Browser Viewport (Webpage UI Screenshot with tailored canvas background) */}
      <div
        className="uiverse-browser-viewport relative block w-full aspect-[16/9] overflow-hidden cursor-pointer m-0 p-0"
        style={{ backgroundColor: viewportBg }}
        onClick={() => onOpenDetails(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenDetails(project);
          }
        }}
        aria-label={`Inspect full breakdown and security tools for ${project.name}`}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={`preview-${project.id}`}
            src={project.image}
            alt={project.imageAlt}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.35, ease: MOTION_EASE }}
            className="block h-full w-full object-contain object-left-top transition-transform duration-500 ease-out group-hover:scale-[1.012]"
          />
        </AnimatePresence>
        <span className="uiverse-preview-action" aria-hidden="true">
          <span>Tap to inspect</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </div>
  );
}
