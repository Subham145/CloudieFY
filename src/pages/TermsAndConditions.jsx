import React from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";

const Section = ({ title, children }) => <section className="mb-9">
  <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-3">{title}</h2>
  <div className="space-y-3 text-slate-600 dark:text-slate-300 leading-7">{children}</div>
</section>;

export default function TermsAndConditions() {
  return <main className="pt-28 pb-20 min-h-screen bg-white dark:bg-[#080b12]">
    <Seo title="Terms & Conditions | Cloudiefy Innovations Pvt. Ltd." description="Website and service terms for Cloudiefy Innovations Pvt. Ltd." path="/terms-and-conditions" />
    <article className="max-w-4xl mx-auto px-5 sm:px-8">
      <p className="text-sm font-semibold tracking-widest uppercase text-[#ea005a] mb-4">Legal</p>
      <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-5">Terms & Conditions</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-2">Effective date: 23 December 2026</p>
      <p className="text-slate-500 dark:text-slate-400 mb-10">Last updated: 23 December 2026</p>
      <Section title="1. About these terms">
        <p>These terms apply to your use of cloudiefy.com and enquiries made through this website. Cloudiefy Innovations Pvt. Ltd. ("Cloudiefy", "we", "our" or "us") provides software development, CRM, e-commerce, business automation and related technology services.</p>
        <p>Paid projects, subscriptions, implementations and support engagements may also be governed by a separate proposal, quotation, statement of work, licence or service agreement. If a specific accepted service document conflicts with these general website terms, the service document governs that engagement to the extent of the conflict.</p>
      </Section>
      <Section title="2. Website use">
        <p>You agree to use this website lawfully and not to interfere with its operation, attempt unauthorised access, submit malicious code, misrepresent your identity or use forms to send unlawful, abusive or misleading material.</p>
        <p>Website content is provided for general information. Features, service descriptions, timelines and commercial terms are not a binding offer unless confirmed in a written proposal or agreement from Cloudiefy.</p>
      </Section>
      <Section title="3. Enquiries and information you provide">
        <p>You are responsible for ensuring that information you submit is accurate and that you are authorised to share it. Do not submit passwords, access tokens, payment-card details, government identity numbers or other sensitive information through general website forms.</p>
        <p>Submitting an enquiry or deletion request does not create a customer relationship or guarantee that a deletion request can be completed before identity, authority or legal requirements are checked.</p>
      </Section>
      <Section title="4. Projects, fees and delivery">
        <p>Project scope, deliverables, fees, taxes, payment milestones, acceptance criteria, timelines, warranty or support coverage and change requests will be described in the applicable quotation or service agreement. Work outside the agreed scope may require a written change order and additional fees.</p>
        <p>Unless expressly agreed otherwise in writing, third-party subscriptions, platform fees, hosting, domains, messaging charges, payment-gateway fees and other external costs are separate from Cloudiefy's professional fees.</p>
      </Section>
      <Section title="5. Intellectual property">
        <p>Each party retains ownership of materials, software, tools, brands and intellectual property it owned or developed independently before an engagement. Ownership or licensing of project-specific deliverables will be set out in the relevant proposal or service agreement.</p>
        <p>You must not copy, resell, reverse engineer or misuse Cloudiefy's website content, branding or proprietary materials except as permitted by law or with our written permission.</p>
      </Section>
      <Section title="6. Third-party services and WhatsApp integrations">
        <p>Some projects may connect to third-party services such as Meta WhatsApp Business Platform / Cloud API, payment providers, hosting providers, messaging services or other customer-selected systems. Those services are operated by their respective providers and are subject to their own terms, availability, fees and policies.</p>
        <p>Where you ask Cloudiefy to configure or support a WhatsApp integration, you are responsible for the WhatsApp Business Account and phone numbers you control, notices and permissions required for your users, the content of your communications, and compliance with applicable Meta terms and messaging policies. Cloudiefy performs the agreed technical services within the access and instructions you authorise.</p>
      </Section>
      <Section title="7. Availability and support">
        <p>We aim to keep our website and services useful and available, but we do not promise uninterrupted access. Maintenance, third-party outages, internet connectivity, security events or circumstances beyond our reasonable control may affect availability. Any service-level commitment applies only if stated in a separate written agreement.</p>
      </Section>
      <Section title="8. Confidentiality and privacy">
        <p>Each party should protect the other party's non-public information received in connection with a project and use it only for the relevant purpose, subject to any separate confidentiality agreement. Our handling of personal information is described in the <Link className="text-[#ea005a] font-semibold" to="/privacy-policy">Privacy Policy</Link>.</p>
      </Section>
      <Section title="9. Disclaimers and liability">
        <p>To the extent permitted by law, the website is provided on an "as available" basis and we exclude implied warranties that cannot lawfully be excluded. Nothing in these terms excludes liability that cannot be excluded under applicable law.</p>
        <p>To the extent permitted by law, Cloudiefy is not responsible for indirect or consequential losses, or outages, changes or actions of third-party platforms outside our reasonable control. Any agreed liability cap or allocation of risk for a paid engagement will be stated in its separate contract.</p>
      </Section>
      <Section title="10. Suspension or termination">
        <p>We may restrict access to the website where reasonably necessary to protect users, systems or legal interests. Ending a paid engagement, transition assistance, outstanding payments and return or deletion of customer data are governed by the applicable service agreement and law.</p>
      </Section>
      <Section title="11. Changes and governing law">
        <p>We may update these website terms by publishing a revised version on this page. These terms are governed by the laws of India. Subject to mandatory legal requirements and any dispute-resolution terms in a separate service agreement, courts with competent jurisdiction in Indore, Madhya Pradesh will have jurisdiction.</p>
      </Section>
      <Section title="12. Contact">
        <p>Cloudiefy Innovations Pvt. Ltd.<br />108, Orange Business Park, Bhawarkua, Indore, Madhya Pradesh – 452001, India<br />Email: <a className="text-[#ea005a] font-semibold" href="mailto:info@cloudiefy.com">info@cloudiefy.com</a><br />Phone: +91 7223039329 / +91 9009499992</p>
      </Section>
      <div className="pt-6 border-t border-slate-200 dark:border-white/10 text-sm text-slate-500 dark:text-slate-400">
        Related: <Link className="text-[#ea005a] font-semibold" to="/privacy-policy">Privacy Policy</Link> · <Link className="text-[#ea005a] font-semibold" to="/data-deletion">Data Deletion Request</Link>
      </div>
    </article>
  </main>;
}
