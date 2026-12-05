import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import type { ResumeEntry } from "@/data/resumes";

interface ResumeViewProps {
  resume: ResumeEntry;
}

export function ResumeView({ resume }: ResumeViewProps) {

  return (
    <Section title={resume.label} subtitle={resume.description}>
      <ScrollReveal>
        <Card className="overflow-hidden p-0">
          <object
            data={`${resume.file}#view=FitH`}
            type="application/pdf"
            className="h-[80vh] w-full"
            aria-label={resume.label}
          >
            <div className="p-8 text-center">
              <p className="mb-4 text-[var(--text-secondary)]">
                Your browser can&apos;t preview PDFs inline.
              </p>
              <Link href={resume.file} target="_blank" rel="noopener noreferrer">
                <Button variant="primary" size="md">
                  <FontAwesomeIcon
                    icon={faArrowUpRightFromSquare}
                    className="h-4 w-4"
                    style={{ color: "#FFFFFF" }}
                  />
                  Open PDF
                </Button>
              </Link>
            </div>
          </object>
        </Card>
      </ScrollReveal>
    </Section>
  );
}
