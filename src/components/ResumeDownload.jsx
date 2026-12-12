import { personalInfo } from '../data/portfolio';

export function ResumeDownload() {
  return (
    <a className="button resume-download" href={personalInfo.resume} download={personalInfo.resumeFilename}>
      <span className="resume-download-icon" aria-hidden="true">↓</span>
      <span>Download resume</span>
      <span className="resume-download-format" aria-hidden="true">PDF</span>
    </a>
  );
}
