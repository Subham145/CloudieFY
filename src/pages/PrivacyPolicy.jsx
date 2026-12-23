import React from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";

const Section = ({ title, children }) => <section className="mb-9">
  <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-3">{title}</h2>
  <div className="space-y-3 text-slate-600 dark:text-slate-300 leading-7">{children}</div>
</section>;

export default function PrivacyPolicy() {
  return <main className="pt-28 pb-20 min-h-screen bg-white dark:bg-[#080b12]">
    <Seo title="Privacy Policy | Cloudiefy Innovations Pvt. Ltd." description="How Cloudiefy Innovations Pvt. Ltd. collects, uses, shares and handles information submitted through its website and services." path="/privacy-policy" />
    <article className="max-w-4xl mx-auto px-5 sm:px-8">
      <p className="text-sm font-semibold tracking-widest uppercase text-[#ea005a] mb-4">Legal</p>
      <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-5">Privacy Policy</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-2">Effective date: 23 December 2026</p>
      <p className="text-slate-500 dark:text-slate-400 mb-10">Last updated: 23 December 2026</p>
      <div className="border-l-4 border-[#ea005a] bg-slate-50 dark:bg-white/[0.04] rounded-r-2xl p-5 mb-10 text-slate-700 dark:text-slate-300 leading-7">
        This policy explains how Cloudiefy handles information submitted through cloudiefy.com and information processed when a customer engages Cloudiefy for software, CRM, business automation or an authorised WhatsApp integration.
      </div>
      <Section title="1. Who we are">
        <p>Cloudiefy Innovations Pvt. Ltd. ("Cloudiefy", "we", "our" or "us") is based at 108, Orange Business Park, Bhawarkua, Indore, Madhya Pradesh – 452001, India.</p>
        <p>For privacy questions or requests, contact <a className="text-[#ea005a] font-semibold" href="mailto:info@cloudiefy.com">info@cloudiefy.com</a> or call +91 7223039329.</p>
      </Section>
      <Section title="2. Information we collect">
        <p>Depending on your interaction with us, we may receive your name, business email, phone number, enquiry subject and message; details included in a deletion request such as a WhatsApp number, business or account name and request details; information supplied in connection with software and support services; and basic technical or diagnostic information processed by website hosting and security services.</p>
        <p>Please do not submit passwords, access tokens, payment-card details, government identity numbers or sensitive personal information through general website forms.</p>
      </Section>
      <Section title="3. WhatsApp and Meta-related services">
        <p>Where a customer engages Cloudiefy to configure or support a WhatsApp Business Platform / Cloud API integration, the customer remains responsible for its business use of WhatsApp, its notices to end users, its lawful basis for processing and the permissions it grants.</p>
        <p>Depending on the agreed integration and the customer-authorised access, information may include WhatsApp Business Account or phone-number identifiers, message content, templates, webhook events and delivery or read-status metadata. Cloudiefy handles such information only to provide or support the agreed service and according to applicable customer instructions and platform terms.</p>
        <p>Meta Platforms operates its own services and processes information under its own terms and policies. This policy does not replace a business customer's privacy notice to its own users.</p>
      </Section>
      <Section title="4. How we use information">
        <p>We use information to respond to enquiries, provide and support contracted services, assess privacy requests, maintain service records, protect the website and systems, and meet applicable legal obligations. Information submitted through a deletion request is not used by us to send marketing messages.</p>
      </Section>
      <Section title="5. Service providers and international processing">
        <p>The website is hosted through Vercel. The compliance-request database has been provisioned with Neon in the AWS Asia Pacific (Singapore) region. These providers process information to provide their infrastructure services under their applicable terms.</p>
        <p>The database region stated above describes the provisioned Neon database only; it is not a representation that every provider or every processing activity is located in Singapore. Depending on the service used, providers may process information in other locations.</p>
        <p>We do not sell personal information. We may disclose information to a provider supporting the relevant service, where required by law, or where reasonably necessary to protect rights, users or systems.</p>
      </Section>
      <Section title="6. Cookies, analytics and embedded services">
        <p>The website currently loads Google Analytics to understand general website traffic and improve the site. Google Analytics may use cookies or similar technologies and may process technical information such as browser, device, page and interaction data. Google provides information about its processing in its own privacy documentation. You can manage cookies through your browser settings and use Google's available controls where applicable.</p>
        <p>The Contact page embeds a Google Maps map to show our office location. When the map is loaded, your browser connects to Google and Google may receive technical information such as your IP address and browser data under Google's terms and privacy policy. You can choose not to load or interact with the embedded map.</p>
        <p>The website's FAQ chatbot currently generates its suggested responses locally in your browser. Its messages are not submitted to a Cloudiefy chatbot server by the current implementation.</p>
      </Section>
      <Section title="7. Retention">
        <p>We retain information for as long as reasonably necessary for the purpose for which it was collected, including responding to you, completing a verified request, maintaining required business records, resolving disputes and meeting legal obligations. Information processed on behalf of a business customer is also handled according to the applicable service agreement and customer instructions.</p>
        <p>Cloudiefy is formalising service-specific retention periods. We do not publish a fixed number of days in this policy until those periods have been confirmed for the relevant systems and records. Where information is no longer needed, we take steps to delete or otherwise dispose of it, subject to applicable legal and operational exceptions.</p>
      </Section>
      <Section title="8. Security">
        <p>We use reasonable operational and technical measures appropriate to the systems and information involved. No internet transmission or storage system can be guaranteed to be completely secure. Please contact us promptly if you believe information submitted to Cloudiefy has been exposed or misused.</p>
      </Section>
      <Section title="9. Your choices and requests">
        <p>You may contact us to request access, correction or deletion of information Cloudiefy holds about you, subject to applicable law and verification of your identity or authority. Use our <Link className="text-[#ea005a] font-semibold" to="/data-deletion">Data Deletion Request</Link> page to submit and track a deletion request.</p>
      </Section>
      <Section title="10. Children">
        <p>Our website and business services are intended for organisations and adults acting in a professional or business capacity. We do not knowingly seek to collect children's personal information through our general enquiry forms.</p>
      </Section>
      <Section title="11. Changes to this policy">
        <p>We may update this policy as our services, systems or legal requirements change. The latest version will be published on this page with its updated date.</p>
      </Section>
      <Section title="12. Contact">
        <p>Cloudiefy Innovations Pvt. Ltd.<br />108, Orange Business Park, Bhawarkua, Indore, Madhya Pradesh – 452001, India<br />Email: <a className="text-[#ea005a] font-semibold" href="mailto:info@cloudiefy.com">info@cloudiefy.com</a><br />Phone: +91 7223039329 / +91 9009499992</p>
      </Section>
      <div className="pt-6 border-t border-slate-200 dark:border-white/10 text-sm text-slate-500 dark:text-slate-400">
        Related: <Link className="text-[#ea005a] font-semibold" to="/terms-and-conditions">Terms & Conditions</Link> · <Link className="text-[#ea005a] font-semibold" to="/data-deletion">Data Deletion</Link>
      </div>
    </article>
  </main>;
}
