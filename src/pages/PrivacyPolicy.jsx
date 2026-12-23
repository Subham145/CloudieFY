import React from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";

const Section = ({ title, children }) => (
  <section className="mb-9">
    <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-3">{title}</h2>
    <div className="space-y-3 text-slate-600 dark:text-slate-300 leading-7">{children}</div>
  </section>
);

export default function PrivacyPolicy() {
  return (
    <main className="pt-28 pb-20 min-h-screen bg-white dark:bg-[#080b12]">
      <Seo
        title="Privacy Policy | Cloudiefy Innovations Pvt. Ltd."
        description="Cloudiefy's privacy practices for website enquiries, software services and customer-authorised WhatsApp Business Platform integrations."
        path="/privacy-policy"
      />
      <article className="max-w-4xl mx-auto px-5 sm:px-8">
        <p className="text-sm font-semibold tracking-widest uppercase text-[#ea005a] mb-4">Legal</p>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-5">Privacy Policy</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-2">Effective date: 23 December 2026</p>
        <p className="text-slate-500 dark:text-slate-400 mb-10">Last updated: 23 December 2026</p>

        <div className="border-l-4 border-[#ea005a] bg-slate-50 dark:bg-white/[0.04] rounded-r-2xl p-5 mb-10 text-slate-700 dark:text-slate-300 leading-7">
          This policy describes how Cloudiefy Innovations Pvt. Ltd. handles information received through cloudiefy.com and while providing agreed software, CRM, ERP, business automation and customer-authorised WhatsApp Business Platform services.
        </div>

        <Section title="1. Company and scope">
          <p>Cloudiefy Innovations Pvt. Ltd. ("Cloudiefy", "we", "our" or "us") is based at 108, Orange Business Park, Bhawarkua, Indore, Madhya Pradesh – 452001, India. We develop and support business software, CRM and ERP solutions, website and application integrations, and automation services.</p>
          <p>This policy applies to our public website and to information we process when a business customer engages us for an agreed service. A customer may have a separate privacy notice governing its own interactions with people who message that customer on WhatsApp. This policy does not replace that notice.</p>
        </Section>

        <Section title="2. Information we may collect or receive">
          <p>Depending on the service and the access a customer authorises, information may include:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Business and contact information:</strong> legal or trading business name, business address, administrator name, business email, phone number and support contact details.</li>
            <li><strong>WhatsApp account and integration identifiers:</strong> WhatsApp Business Account (WABA) ID, business portfolio or account identifiers, phone-number ID, display phone number, app or integration identifiers, authorised permission and connection status.</li>
            <li><strong>Customer and recipient information:</strong> phone numbers, names, customer identifiers and other details that a business customer chooses to provide to its CRM, ERP or messaging workflow.</li>
            <li><strong>Messaging information:</strong> message content and attachments where the agreed integration receives or processes them, message templates and categories, timestamps, delivery, read, failure and reply status, and related webhook events.</li>
            <li><strong>Technical and diagnostic information:</strong> API request metadata, webhook delivery details, error records, timestamps, IP or device information, application logs and security events, to the extent made available by the relevant system.</li>
            <li><strong>Website form information:</strong> name, email address, phone number, business or account name, enquiry content and information submitted in a privacy or deletion request.</li>
          </ul>
          <p>Please do not send passwords, access tokens, complete payment-card numbers, bank credentials, government identity numbers or other sensitive identifiers through general website forms or ordinary support email.</p>
        </Section>

        <Section title="3. How information is collected">
          <p>We may receive information directly from a business customer or its authorised administrator, from website forms and support communications, from systems the customer asks us to connect, or through APIs and webhooks enabled for a contracted integration.</p>
          <p>Where an implementation uses Meta's Embedded Signup flow, an authorised business administrator may complete Meta's onboarding and grant the permissions requested by the app. The information returned by that flow depends on the products, permissions and setup actually enabled for that customer. Embedded Signup is used only where it has been configured and made available in the relevant customer implementation; this policy does not represent that every Cloudiefy service currently uses it.</p>
        </Section>

        <Section title="4. WhatsApp Business Platform and Meta integrations">
          <p>Where included in a customer's project, Cloudiefy can develop or support a direct integration with the WhatsApp Business Platform / Cloud API. Depending on the agreed scope, an integration may exchange messages and approved templates, receive webhook notifications, reflect delivery or read status, and connect messaging activity with the customer's CRM or ERP workflow.</p>
          <p>The business customer decides which WhatsApp Business Account and phone number to connect, the purposes for messaging, the recipients, the content and the operating instructions. Cloudiefy processes information made available through permissions authorised by that customer and only for the contracted implementation, support and related purposes.</p>
          <p>Information sent through the Cloud API is transmitted to or received from Meta as part of the messaging service. Meta operates the WhatsApp Business Platform and processes information under its own terms, policies and privacy documentation. Meta may also provide platform data, such as account identifiers, template status or webhook events, to the authorised integration.</p>
          <p>A customer's use of WhatsApp must follow applicable Meta terms and policies, including its Business Messaging Policy. The customer is responsible for appropriate notices, lawful permissions, opt-in and opt-out handling, recipient lists and message content. Cloudiefy does not determine the customer's lawful basis for contacting its end users.</p>
        </Section>

        <Section title="5. Why we use information">
          <p>We use information to respond to enquiries, provide and maintain contracted software and integrations, configure authorised connections, route or support messages, process webhook events, display relevant messaging status, troubleshoot errors, protect systems, manage billing and support, assess and respond to privacy requests, and meet legal obligations.</p>
          <p>We do not use customer WhatsApp information for unrelated advertising or sell personal information. We do not use one customer's chat information for another customer's messaging purposes.</p>
        </Section>

        <Section title="6. Customer, Cloudiefy and Meta responsibilities">
          <p>For a business customer's own communications with its end users, the customer generally decides why and how those messages are sent and remains responsible for the customer-facing privacy notice, notices and permissions, message purpose, content and recipient choices. Cloudiefy may act as a service provider processing information on the customer's instructions under the applicable agreement.</p>
          <p>For our own website, sales and support enquiries, Cloudiefy handles the information for its own business purposes. Meta independently operates its platform under Meta's terms. The exact legal roles may depend on the product, integration and contract involved.</p>
        </Section>

        <Section title="7. Sharing and service providers">
          <p>We may make information available to Meta when required for a customer-authorised WhatsApp integration, to infrastructure providers supporting the relevant service, to the business customer that controls the integration, and where required by law or necessary to protect rights, users or systems.</p>
          <p>The website is hosted through Vercel. The compliance-request database provisioned for the website is hosted through Neon in AWS Asia Pacific (Singapore). The website also loads Google Analytics and embeds Google Maps on the Contact page. These providers process technical or submitted information as needed to provide their services under their own terms.</p>
          <p>The Neon database region describes that specific database only. It does not mean all processing, backups, support access or third-party services occur in Singapore. Other providers may be used for a particular customer deployment under that project's technical and contractual arrangements.</p>
        </Section>

        <Section title="8. Credentials, security and access">
          <p>We do not ask visitors to enter Meta passwords or access tokens into the public website forms. A customer should authorise integrations through the relevant Meta-supported flow and only grant permissions it intends to use.</p>
          <p>Integration credentials, where required by a particular implementation, should be handled server-side and access should be restricted to authorised personnel and services. The compliance website's Neon connection is stored in Vercel as a Sensitive environment variable and uses a separate database application role. This statement describes that specific compliance setup; it is not a certification or a claim that every customer integration has identical controls.</p>
          <p>We use reasonable technical and organisational safeguards appropriate to the service. No internet transmission or storage system can be guaranteed completely secure. Customers should promptly notify us if they suspect an account or integration has been compromised.</p>
        </Section>

        <Section title="9. Cookies, analytics and embedded services">
          <p>The website loads Google Analytics to understand general website traffic and improve the site. Google Analytics may use cookies or similar technologies and may process browser, device, page and interaction information. You can manage cookies through browser settings and use Google's available controls where applicable.</p>
          <p>The Contact page embeds Google Maps. When the map loads, your browser connects to Google, which may receive technical information such as IP address and browser data under Google's terms and privacy policy. The website's FAQ chatbot currently generates suggested responses locally in the browser; its messages are not sent to a Cloudiefy chatbot server by the current implementation.</p>
        </Section>

        <Section title="10. Retention">
          <p>We retain information for as long as reasonably necessary for the purpose for which it was collected, including providing the service, supporting the customer, responding to privacy requests, maintaining required records, resolving disputes and complying with law. Information processed for a business customer is also handled according to the applicable agreement and that customer's instructions.</p>
          <p>Cloudiefy has not confirmed a single fixed retention period that applies to every website record, webhook, customer integration, log and backup. We therefore do not publish an invented number of days. Retention and backup expiry should be agreed for each relevant service and documented before a customer deployment is treated as fully reviewed.</p>
        </Section>

        <Section title="11. Your rights and data deletion">
          <p>Subject to applicable law and verification of identity or authority, you may ask Cloudiefy to access, correct or delete information that we control. A business customer may also ask us to review or disconnect a Cloudiefy-supported WhatsApp integration or to remove data processed on that customer's instructions.</p>
          <p>Use the public <Link className="text-[#ea005a] font-semibold" to="/data-deletion">Data Deletion Request</Link> page or email <a className="text-[#ea005a] font-semibold" href="mailto:info@cloudiefy.com">info@cloudiefy.com</a>. We verify requests before taking action. Some information may need to be retained to comply with law, preserve required transaction or security records, resolve disputes or establish legal claims. Data held by Meta within Meta's own systems is subject to Meta's processes and cannot be deleted by Cloudiefy directly.</p>
        </Section>

        <Section title="12. Children">
          <p>Our website and business services are intended for organisations and adults acting in a business or professional capacity. We do not knowingly seek to collect children's personal information through general enquiry forms.</p>
        </Section>

        <Section title="13. Changes and contact">
          <p>We may update this policy as our systems, services and legal requirements change. The latest version will be published on this page with its updated date.</p>
          <p>Cloudiefy Innovations Pvt. Ltd.<br />108, Orange Business Park, Bhawarkua, Indore, Madhya Pradesh – 452001, India<br />Email: <a className="text-[#ea005a] font-semibold" href="mailto:info@cloudiefy.com">info@cloudiefy.com</a><br />Phone: +91 7223039329 / +91 9009499992<br />Website: <a className="text-[#ea005a] font-semibold" href="https://cloudiefy.com/">https://cloudiefy.com/</a></p>
        </Section>

        <div className="pt-6 border-t border-slate-200 dark:border-white/10 text-sm text-slate-500 dark:text-slate-400">
          Related: <Link className="text-[#ea005a] font-semibold" to="/terms-and-conditions">Terms & Conditions</Link> · <Link className="text-[#ea005a] font-semibold" to="/data-deletion">Data Deletion</Link>
        </div>
      </article>
    </main>
  );
}
