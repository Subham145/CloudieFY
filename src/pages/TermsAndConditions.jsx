import React from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";

const Section = ({ title, children }) => (
  <section className="mb-9">
    <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-3">{title}</h2>
    <div className="space-y-3 text-slate-600 dark:text-slate-300 leading-7">{children}</div>
  </section>
);

export default function TermsAndConditions() {
  return (
    <main className="pt-28 pb-20 min-h-screen bg-white dark:bg-[#080b12]">
      <Seo
        title="WhatsApp Business API Terms & Conditions | Cloudiefy"
        description="Terms for Cloudiefy's software, WhatsApp Business Platform integrations, business messaging automation and technical services."
        path="/terms-and-conditions"
      />
      <article className="max-w-4xl mx-auto px-5 sm:px-8">
        <p className="text-sm font-semibold tracking-widest uppercase text-[#ea005a] mb-4">Legal</p>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-5">Terms & Conditions</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-2">Effective date: 23 December 2026</p>
        <p className="text-slate-500 dark:text-slate-400 mb-10">Last updated: 23 December 2026</p>

        <Section title="1. About Cloudiefy and these terms">
          <p>These terms apply to cloudiefy.com and to services provided by Cloudiefy Innovations Pvt. Ltd. ("Cloudiefy", "we", "our" or "us"), including software development, CRM and ERP solutions, business automation, integrations and, where separately agreed, WhatsApp Business Platform / Cloud API implementation and support.</p>
          <p>Project scope, fees, delivery milestones, support commitments, licences and customer-specific requirements are set out in the accepted quotation, proposal, statement of work or service agreement. That specific document takes priority over these general terms to the extent of any inconsistency.</p>
        </Section>

        <Section title="2. Eligibility and business account registration">
          <p>You must be authorised to act for the business that requests or uses a Cloudiefy service. You are responsible for the accuracy of information provided to Cloudiefy and for maintaining control of your business email, Meta business portfolio, WhatsApp Business Account, phone numbers and administrator access.</p>
          <p>Where onboarding includes Meta Embedded Signup or another Meta-supported authorisation flow, the business administrator must review the account, permissions and assets being connected and must complete the authorisation themselves. Cloudiefy does not ask you to disclose your Meta password to us.</p>
          <p>Access to WhatsApp Business Platform features depends on Meta's eligibility checks, account status, approvals, verification and platform availability. Cloudiefy cannot guarantee that Meta will approve or continue to provide a particular account, number, permission or feature.</p>
        </Section>

        <Section title="3. WhatsApp service description and scope">
          <p>Where specified in your agreement, Cloudiefy may configure or support direct WhatsApp Business Platform / Cloud API connectivity, customer-authorised account onboarding, webhook handling, approved template messaging, delivery status updates, CRM or ERP integration, and business messaging workflows.</p>
          <p>The exact capability depends on the customer's subscription, implementation, Meta permissions, account eligibility and technical configuration. Do not assume that a feature is included merely because it is described as a possible service on this website; the accepted project scope governs.</p>
        </Section>

        <Section title="4. Customer consent, opt-in and recipient lists">
          <p>You are responsible for obtaining and maintaining the permissions, opt-in and notices required to contact each recipient on WhatsApp. You must be able to demonstrate that recipients gave your business a valid expectation and permission to receive the types of messages you send, and you must keep records of how and when the permission was obtained where required.</p>
          <p>You must promptly honour requests to stop, unsubscribe or otherwise opt out of messages and ensure that opted-out recipients are suppressed from future messaging, except for communications that are legally required or specifically requested by the recipient.</p>
          <p>You are responsible for the accuracy, lawful collection and use of contact lists and for removing invalid, recycled, incorrectly assigned or otherwise inappropriate numbers. Cloudiefy's technical integration does not obtain consent on your behalf.</p>
        </Section>

        <Section title="5. Messaging rules, templates and service windows">
          <p>You must comply with the current WhatsApp Business Messaging Policy, WhatsApp Business Terms, applicable Meta developer terms, applicable law and any other rules governing your business category and message purpose. These policies may change from time to time.</p>
          <p>Where Meta requires an approved message template, you may send an outbound business-initiated message only using a template that is approved and available for the relevant purpose and language. You are responsible for the accuracy of template content, category, language, variables and use.</p>
          <p>When a recipient messages your business, a 24-hour customer-service window generally opens or resets with each user message under the current WhatsApp Business Platform policy. During that window, eligible free-form replies may be sent. Outside that 24-hour window, business-initiated messages must use an approved template where required by Meta. Meta may update the window, exceptions or related messaging rules; you must follow the current rules and account-specific limits shown by Meta.</p>
          <p>You must not send spam, unsolicited or misleading messages, unlawful content, deceptive promotions, threats, abusive content or content prohibited by Meta or applicable law. You must not use the service to impersonate another party, evade restrictions, distribute malware or conduct fraud.</p>
        </Section>

        <Section title="6. Customer content and responsibilities">
          <p>You are solely responsible for message content, offers, claims, attachments, links, recipient targeting, frequency, timing and the business purposes for which your communications are sent. You must maintain any privacy notice, customer support route, consent records and opt-out process required for your business.</p>
          <p>You must not use Cloudiefy's systems to circumvent Meta enforcement, account quality controls, template review, messaging limits or other platform safeguards. You must promptly notify Cloudiefy if a connected account, phone number, integration credential or webhook endpoint is compromised.</p>
        </Section>

        <Section title="7. API access, security and acceptable use">
          <p>You must use API access and connected assets only for the purposes authorised by your business and within the permissions granted by Meta. You must keep administrator accounts and credentials secure, restrict access to people who need it, and not share access tokens or secrets through public forms, tickets or source repositories.</p>
          <p>Cloudiefy may limit, suspend or refuse an integration request where the intended use appears unlawful, unsafe, inconsistent with Meta rules, outside the agreed scope or likely to harm users, Cloudiefy or the platform.</p>
        </Section>

        <Section title="8. Fees, subscription and external charges">
          <p>Cloudiefy's professional fees, subscription charges, implementation charges, support charges, taxes, payment schedule and renewal terms are those stated in the accepted quotation or service agreement. A fee is payable according to that document.</p>
          <p>Meta platform charges, messaging or template fees, third-party software subscriptions, hosting, domain, payment gateway, telecom and other external costs may be charged separately by the relevant provider or passed through where agreed. Meta may change pricing, categories, thresholds or billing rules independently of Cloudiefy.</p>
        </Section>

        <Section title="9. Meta and third-party platform dependency">
          <p>WhatsApp Business Platform, Meta developer services, Embedded Signup, Graph API, webhooks and associated Meta assets are controlled by Meta. Their availability, functionality, pricing, permissions, account review and policies may change or be interrupted independently of Cloudiefy.</p>
          <p>Cloudiefy is not responsible for Meta's decisions to reject, restrict, rate-limit, suspend, disable or terminate a business account, phone number, template, app or permission. We may help investigate or provide support within the agreed scope but cannot override Meta decisions.</p>
        </Section>

        <Section title="10. Suspension and termination for policy violations">
          <p>Cloudiefy may suspend or restrict its own integration or services, where reasonably necessary, if you breach these terms, fail to pay an amount due, misuse the API, ignore opt-out requests, send prohibited or unsolicited messages, expose credentials, create a security risk or cause a credible risk of platform or legal violation.</p>
          <p>Where practicable, we will provide notice and an opportunity to resolve the issue. We may act immediately where needed to prevent harm, protect systems or comply with a provider or legal requirement. Suspension by Cloudiefy does not itself terminate or delete your Meta account; account disconnection or asset removal must follow the relevant Meta and service procedures.</p>
        </Section>

        <Section title="11. Privacy, data handling and deletion">
          <p>Our handling of information is described in the <Link className="text-[#ea005a] font-semibold" to="/privacy-policy">Privacy Policy</Link>. You may submit a privacy or deletion request through the <Link className="text-[#ea005a] font-semibold" to="/data-deletion">Data Deletion Request</Link> page or by emailing info@cloudiefy.com.</p>
          <p>You remain responsible for the data you control in your own systems and for providing instructions on customer data handled by Cloudiefy under your agreement. Any deletion is subject to verification, applicable law, backup cycles, technical feasibility and legitimate retention exceptions. Data stored by Meta in Meta-controlled systems is subject to Meta's own processes.</p>
        </Section>

        <Section title="12. Intellectual property">
          <p>Each party retains rights to materials, software, brands, data and intellectual property it owned or developed independently. The ownership or licence of project-specific deliverables, custom code, templates and configuration will be stated in the applicable project agreement. You grant Cloudiefy the limited rights needed to perform the contracted services using materials you provide.</p>
        </Section>

        <Section title="13. Availability, disclaimers and limitation of liability">
          <p>We aim to provide reliable services but do not promise uninterrupted or error-free operation. Maintenance, internet or telecom outages, third-party changes, Meta platform incidents, account restrictions, cyber events and circumstances outside our reasonable control may interrupt a service. Any service-level commitment applies only if stated in a separate written agreement.</p>
          <p>To the extent permitted by law, Cloudiefy is not liable for indirect, incidental, special or consequential loss, lost profits, loss of goodwill or losses caused by a third-party platform's decisions or outage. Nothing in these terms excludes liability that cannot be excluded under applicable law. Any agreed liability cap for a paid engagement will be stated in that engagement's contract.</p>
        </Section>

        <Section title="14. Termination and transition">
          <p>Either party may terminate a paid engagement according to the applicable service agreement. On termination, access to Cloudiefy services may be disabled and outstanding fees remain payable. Data return, export, deletion, account disconnection, transition support and any applicable retention period are governed by the service agreement and applicable law.</p>
        </Section>

        <Section title="15. Governing law and disputes">
          <p>These terms are governed by the laws of India. Subject to mandatory legal requirements and any dispute-resolution process in a separate service agreement, courts of competent jurisdiction in Indore, Madhya Pradesh will have jurisdiction.</p>
        </Section>

        <Section title="16. Contact">
          <p>Cloudiefy Innovations Pvt. Ltd.<br />108, Orange Business Park, Bhawarkua, Indore, Madhya Pradesh – 452001, India<br />Email: <a className="text-[#ea005a] font-semibold" href="mailto:info@cloudiefy.com">info@cloudiefy.com</a><br />Phone: +91 7223039329 / +91 9009499992<br />Website: <a className="text-[#ea005a] font-semibold" href="https://cloudiefy.com/">https://cloudiefy.com/</a></p>
        </Section>

        <div className="pt-6 border-t border-slate-200 dark:border-white/10 text-sm text-slate-500 dark:text-slate-400">
          Related: <Link className="text-[#ea005a] font-semibold" to="/privacy-policy">Privacy Policy</Link> · <Link className="text-[#ea005a] font-semibold" to="/data-deletion">Data Deletion Request</Link>
        </div>
      </article>
    </main>
  );
}
