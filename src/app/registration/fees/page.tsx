import type { Metadata } from 'next';
import Image from 'next/image';
import { Check, Info } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import Section from '@/components/layout/Section';
import PricingTable from '@/components/sections/PricingTable';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/Alert';
import { authorRegistration, bankDetails, registrationIncludes, studentOffer, upiId } from '@/data/registration';

export const metadata: Metadata = {
  title: 'Registration Fees',
  description: 'View OAIC 2026 registration fees for students, academics, industry, and international attendees.',
};

const notes = [
  'Payment accepted via NEFT/RTGS, credit/debit card, and UPI.',
  'Each accepted paper requires at least one full registration.',
];

export default function RegistrationFeesPage() {
  return (
    <>
      <PageHeader
        title="Registration Fees"
        description="Register early for the best rates. Early Bird closes 15th September 2026."
        breadcrumbs={[{ label: 'Registration' }, { href: '/registration/fees', label: 'Registration Fees' }]}
      />
      <Section>
        <div className="container-wide max-w-5xl">
          <PricingTable />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="surface p-6">
              <h2 className="font-sans text-lg font-semibold">Registration includes</h2>
              <ul className="mt-4 space-y-2.5">
                {registrationIncludes.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden />
                    <span className="text-[15px] text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Alert>
              <Info aria-hidden />
              <AlertTitle>Important notes</AlertTitle>
              <AlertDescription>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </AlertDescription>
            </Alert>
          </div>

          <section id="student-participation" className="mt-10 scroll-mt-28">
            <div className="surface p-5 md:p-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">Special call for participation</p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-primary-950 md:text-3xl">
                OAIC 2026: Attendee Registration
              </h2>
              <p className="mt-2 text-lg font-medium text-gray-800">Special Student Participation Offer</p>
              <p className="mt-2 text-sm font-semibold text-primary-800">
                This special student registration offer is valid until {studentOffer.validUntil}.
              </p>
              <p className="mt-5 leading-relaxed text-gray-700">{studentOffer.intro}</p>

              <h3 className="mt-6 font-sans text-lg font-semibold">Special Registration Categories</h3>
              <div className="surface mt-3 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50 text-primary-950">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Participant Category</th>
                      <th className="px-4 py-3 text-right font-semibold">Registration Fee</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {studentOffer.fees.map((row) => (
                      <tr key={row.category}>
                        <td className="px-4 py-3 text-gray-700">{row.category}</td>
                        <td className="px-4 py-3 text-right font-semibold text-primary-950">{row.fee}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-sm text-gray-500">{studentOffer.feeNote}</p>

              <div className="callout mt-6">
                <h3 className="font-sans text-base font-semibold">Special Benefits for Outstation Students</h3>
                <p className="mt-1 text-gray-700">{studentOffer.outstation}</p>
              </div>

              <h3 className="mt-6 font-sans text-lg font-semibold">Important Conditions</h3>
              <ul className="mt-3 space-y-3">
                {studentOffer.conditions.map((condition) => (
                  <li key={condition} className="flex items-start gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-brand-700" aria-hidden />
                    <span className="text-gray-700">{condition}</span>
                  </li>
                ))}
              </ul>

              <div className="callout mt-8">
                <p className="font-semibold text-primary-950">Be Part of OAIC 2026!</p>
                <p className="mt-1 text-gray-700">{studentOffer.closing}</p>
                <p className="mt-3 text-sm text-gray-700">
                  <strong>Dates:</strong> December 18 to 20, 2026. <strong>Venue:</strong> SOA University, Bhubaneswar,
                  Odisha. <strong>Website:</strong>{' '}
                  <a className="font-medium text-brand-700 underline" href="https://www.oaic.in">
                    https://www.oaic.in
                  </a>
                </p>
                <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-brand-700">
                  Connect. Collaborate. Innovate.
                </p>
              </div>
            </div>
          </section>

          <section id="author-registration" className="mt-10 scroll-mt-28">
            <div className="surface p-5 md:p-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">Authors</p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-primary-950 md:text-3xl">
                Author Registration Instructions
              </h2>
              <p className="callout mt-4 font-medium text-primary-950">
                Last date of author registration is {authorRegistration.lastDate}.
              </p>
              <ul className="mt-5 space-y-3">
                {authorRegistration.instructions.map((instruction) => (
                  <li key={instruction} className="flex items-start gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-brand-700" aria-hidden />
                    <span className="leading-relaxed text-gray-700">{instruction}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-gray-700">
                For any problem/query in registration please contact:{' '}
                <a className="font-medium text-brand-700 underline" href={`mailto:${authorRegistration.contact.email}`}>
                  {authorRegistration.contact.email}
                </a>
                {authorRegistration.contact.phones.map((phone) => (
                  <span key={phone}>
                    {', '}
                    <a className="font-medium text-brand-700" href={`tel:${phone.replace(/\s/g, '')}`}>
                      {phone}
                    </a>
                  </span>
                ))}
              </p>
            </div>
          </section>

          <section id="payment-details" className="mt-10 scroll-mt-28">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-[1.4fr_1fr]">
              <div className="surface p-5 md:p-8">
                <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">Bank Transfer</p>
                <h2 className="mb-4 mt-1 font-serif text-2xl font-semibold text-primary-950">Payment Details</h2>
                <dl className="divide-y divide-gray-200">
                  {bankDetails.map((detail) => (
                    <div key={detail.label} className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[13rem_1fr]">
                      <dt className="text-sm font-medium text-gray-600">{detail.label}</dt>
                      <dd className="break-words font-semibold text-primary-950">{detail.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="surface p-5 text-center">
                <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">Scan &amp; Pay (UPI)</p>
                <Image
                  src="/images/payment-qr.jpeg"
                  alt="UPI QR code for AIC-SOA Foundation, Central Bank of India"
                  width={464}
                  height={806}
                  className="mx-auto mt-3 h-auto w-full max-w-[260px] rounded-lg"
                />
                <p className="mt-3 text-sm text-gray-600">UPI ID</p>
                <p className="break-all font-semibold text-primary-950">{upiId}</p>
              </div>
            </div>
          </section>
        </div>
      </Section>
    </>
  );
}
