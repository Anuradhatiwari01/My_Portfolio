import { FiBriefcase, FiMail } from 'react-icons/fi';
import { Button, CalloutBanner, DetailRow, Section } from '@/components/ui';
import { DEGREE, SCHOLARSHIPS } from '@/data/education';
import { SITE } from '@/constants/site';

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education"
      title="Studying computer science"
      description="B.Tech at Sitare University with SRMU, on a full scholarship, expected May 2027."
    >
      <DetailRow label="Degree" className="py-6">
        <h3 className="text-lg">{DEGREE.title}</h3>
        <p>{DEGREE.school}</p>
        <p className="text-muted text-sm tabular-nums">{DEGREE.completion}</p>
        <p className="mt-3 text-sm">Coursework: {DEGREE.coursework}</p>
      </DetailRow>

      <DetailRow label="Scholarships" className="border-b py-6">
        <ul className="space-y-2">
          {SCHOLARSHIPS.map((scholarship) => (
            <li key={scholarship.name}>
              {scholarship.name}
              <span className="text-muted block text-sm tabular-nums">{scholarship.period}</span>
            </li>
          ))}
        </ul>
      </DetailRow>

      <CalloutBanner
        className="mt-10"
        icon={<FiBriefcase className="text-xl" aria-hidden="true" />}
        action={
          <Button icon={<FiMail />} href={`mailto:${SITE.email}`}>
            Get in Touch
          </Button>
        }
      >
        {SITE.internshipCallout}
      </CalloutBanner>
    </Section>
  );
}
