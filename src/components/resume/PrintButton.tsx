"use client";

import { MagneticButton } from "@/components/ui/MagneticButton";

/**
 * No PDF has been uploaded to the site, so this does not pretend to download
 * one. It opens the browser's own print dialog, where the page can be saved as
 * a PDF — which is the same artefact, produced honestly.
 */
export function PrintButton({ className }: { className?: string }) {
  return (
    <MagneticButton
      size="lg"
      icon="download"
      iconPosition="left"
      onClick={() => window.print()}
      className={className}
    >
      Print / Save as PDF
    </MagneticButton>
  );
}
