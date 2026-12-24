import { FiArrowUpRight, FiBriefcase, FiMail } from 'react-icons/fi';
import { Button, CalloutBanner, DetailRow, Section } from '@/components/ui';
import { CODING_PROFILES, DEGREE, SCHOLARSHIPS } from '@/data/education';
import { SITE } from '@/constants/site';
import { EXTERNAL_LINK } from '@/lib/externalLink';

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Studying computer science">
      <DetailRow label="Degree" className="py-6">
        <h3 className="text-lg">{DEGREE.title}</h3>
        <p>{DEGREE.school}</p>
        <p className="text-muted text-sm">{DEGREE.completion}</p>
        <p className="mt-3 text-sm">Coursework: {DEGREE.coursework}</p>
      </DetailRow>

      <DetailRow label="Scholarships" className="py-6">
        <ul className="space-y-2">
          {SCHOLARSHIPS.map((scholarship) => (
            <li key={scholarship.name}>
              {scholarship.name}
              <span className="text-muted block text-sm">{scholarship.period}</span>
            </li>
          ))}
        </ul>
      </DetailRow>

      <DetailRow label="Problem Solving" className="border-b py-6">
        <p>Completed the 45-Day SDE Sheet Challenge.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {CODING_PROFILES.map((profile) => (
            <Button
              key={profile.label}
              variant="secondary"
              size="sm"
              icon={<FiArrowUpRight />}
              href={profile.href}
              {...EXTERNAL_LINK}
            >
              {profile.label}
            </Button>
          ))}
        </div>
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
