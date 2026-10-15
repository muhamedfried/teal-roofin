import { Link } from 'react-router-dom';

const policySections = [
  {
    id: 'information-collected',
    title: '2. Information We Collect',
    content: (
      <>
        <p>We collect the following categories of information:</p>
        <h3>a. Personal Information You Provide</h3>
        <p><strong>Contact Information:</strong> First name, last name, email address, phone number (including mobile number for SMS communications), and property address.</p>
        <p><strong>Project Information:</strong> Details about your roofing project, photos you upload, insurance information (when applicable), and any other information you provide in our contact or estimate forms.</p>
        <p><strong>SMS Consent Data:</strong> Records of your opt-in consent for transactional and/or marketing text messages, including the date, time, and method of consent.</p>
        <h3>b. Automatically Collected Information</h3>
        <p><strong>Usage Data:</strong> IP address, browser type and version, operating system, referring URL, pages visited, time and date of visits, time spent on pages, and click-stream data.</p>
        <p><strong>Device Data:</strong> Device type, screen resolution, unique device identifiers, and mobile network information.</p>
        <h3>c. Communication Data</h3>
        <p>Records of email correspondence, phone calls, contact form submissions, and SMS/text message interactions if you opt in to our messaging program.</p>
      </>
    ),
  },
  {
    id: 'use-of-information',
    title: '3. How We Use Your Information',
    content: (
      <>
        <p>We use the information we collect for the following purposes:</p>
        <p><strong>Service Delivery:</strong> To respond to your inquiries, schedule inspections, prepare estimates, and perform the roofing services you request.</p>
        <p><strong>Transactional Communications:</strong> To send appointment confirmations, inspection and estimate reminders, project status updates, crew arrival notifications, and other service-related messages via SMS (if you opt in to transactional messages).</p>
        <p><strong>Marketing Communications:</strong> To send seasonal promotions, special offers, and service updates via SMS (only if you explicitly opt in to marketing messages).</p>
        <p><strong>Website Improvement:</strong> To analyze usage patterns, improve website functionality, and enhance user experience.</p>
        <p><strong>Legal Compliance:</strong> To comply with applicable laws, regulations, and legal processes.</p>
        <p><strong>Security:</strong> To detect, prevent, and address fraud, unauthorized access, or other illegal activities.</p>
      </>
    ),
  },
  {
    id: 'sms-policy',
    title: '4. SMS/Text Messaging Policy',
    content: (
      <>
        <p>Teal Roofing operates an SMS/text messaging program that allows us to communicate with you via text messages. By opting in, you consent to receive recurring automated text messages from Teal Roofing at the mobile phone number you provided.</p>
        <h3>a. Types of Messages</h3>
        <p><strong>Transactional Messages:</strong> Appointment confirmations, inspection and estimate reminders, project status updates, crew arrival notifications, and follow-up communications related to your roofing service request.</p>
        <p><strong>Marketing Messages:</strong> Seasonal promotions, special offers, and service updates.</p>
        <h3>b. Message Frequency</h3>
        <p>Message frequency varies based on your interactions, project activity, and preferences. You may receive up to 10 messages per month for each category you opt in to.</p>
        <h3>c. Message and Data Rates</h3>
        <p>Message and data rates may apply depending on your mobile carrier and plan. Teal Roofing is not responsible for any carrier fees or charges.</p>
        <h3>d. Opt-Out</h3>
        <p>You may opt out of receiving SMS messages at any time by replying STOP to any message you receive from us. You will receive a one-time confirmation message acknowledging your opt-out. After opting out, you will no longer receive text messages from us unless you re-subscribe.</p>
        <h3>e. Help</h3>
        <p>For assistance with our SMS program, reply HELP to any message, or contact us at <a href="mailto:Aiden@teal-roofing.com">Aiden@teal-roofing.com</a>.</p>
        <h3>f. Consent Not Required for Purchase</h3>
        <p>Your consent to receive SMS messages is not a condition of purchasing any goods or services from Teal Roofing.</p>
        <h3>g. No Sharing of Mobile Information</h3>
        <p>No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Information sharing with subcontractors in support services, such as customer service, is permitted. All other use case categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.</p>
      </>
    ),
  },
  {
    id: 'sharing-information',
    title: '5. Sharing of Information',
    content: (
      <>
        <p>We do not sell your personal information. We may share information only in the following limited circumstances:</p>
        <p><strong>Service Providers:</strong> With trusted third-party service providers who assist us in operating our website, scheduling, customer relationship management (CRM), and SMS delivery, subject to appropriate confidentiality obligations. These providers are prohibited from using your data for any purpose other than providing services to Teal Roofing.</p>
        <p><strong>Insurance Coordination:</strong> When you authorize us to assist with an insurance claim, we may share project documentation with your insurance carrier or adjuster.</p>
        <p><strong>Legal Requirements:</strong> When required by law, subpoena, court order, or governmental regulation.</p>
        <p><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets, your data may be transferred as part of that transaction.</p>
      </>
    ),
  },
  {
    id: 'cookies',
    title: '6. Cookies & Tracking Technologies',
    content: (
      <>
        <p>Our website uses cookies, web beacons, and similar tracking technologies to:</p>
        <ul>
          <li>Remember your preferences and settings.</li>
          <li>Analyze website traffic and usage patterns.</li>
          <li>Measure the effectiveness of our marketing campaigns.</li>
          <li>Deliver relevant content.</li>
        </ul>
        <p>You can control cookie settings through your browser preferences. Disabling cookies may affect your experience on our website. We may use third-party analytics tools, such as Google Analytics, that collect website usage data.</p>
      </>
    ),
  },
  {
    id: 'data-security',
    title: '7. Data Security',
    content: (
      <>
        <p>We implement reasonable administrative, technical, and physical safeguards to protect your personal information, including:</p>
        <ul>
          <li>Encryption of data in transit (TLS/SSL) and at rest, where implemented.</li>
          <li>Access controls limiting employee access to personal data on a need-to-know basis.</li>
          <li>Security assessments and monitoring.</li>
          <li>Secure storage of SMS consent records.</li>
        </ul>
        <p>However, no method of transmission over the Internet or electronic storage is 100% secure. While we strive to protect your data, we cannot guarantee absolute security.</p>
      </>
    ),
  },
  {
    id: 'your-rights',
    title: '8. Your Rights',
    content: (
      <>
        <p>Depending on your jurisdiction, you may have the following rights regarding your personal data:</p>
        <p><strong>Access:</strong> Request a copy of the personal data we hold about you.</p>
        <p><strong>Correction:</strong> Request that we correct inaccurate or incomplete personal data.</p>
        <p><strong>Deletion:</strong> Request that we delete your personal data, subject to legal retention requirements.</p>
        <p><strong>Opt-Out of Marketing:</strong> Unsubscribe from marketing emails by clicking "unsubscribe" in any email, or opt out of SMS marketing by replying STOP.</p>
        <p><strong>Data Portability:</strong> Request your data in a portable, machine-readable format where applicable.</p>
        <p><strong>Restrict Processing:</strong> Request that we limit how we use your data where applicable.</p>
        <p><strong>Update Information:</strong> Update your contact preferences or personal information at any time by contacting us.</p>
        <p>To exercise any of these rights, contact us at <a href="mailto:Aiden@teal-roofing.com">Aiden@teal-roofing.com</a>. We will respond to your request within the timeframe required by applicable law.</p>
      </>
    ),
  },
  {
    id: 'data-retention',
    title: '9. Data Retention',
    content: <p>We retain your personal information only for as long as necessary to fulfill the purposes described in this policy, unless a longer retention period is required or permitted by law. SMS consent records are retained for the duration of your opt-in plus a reasonable period thereafter for compliance purposes.</p>,
  },
  {
    id: 'policy-changes',
    title: '10. Changes to This Policy',
    content: <p>We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated "Last updated" date. We encourage you to review this policy periodically.</p>,
  },
  {
    id: 'contact',
    title: '11. Contact Us',
    content: (
      <>
        <p>If you have questions about this Privacy Policy or our data practices, contact us at:</p>
        <p><strong>Company:</strong> Teal Roofing<br /><strong>Email:</strong> <a href="mailto:Aiden@teal-roofing.com">Aiden@teal-roofing.com</a></p>
        <p>See also our <Link to="/terms-of-service">Terms of Service</Link> for additional information about how we operate our services.</p>
      </>
    ),
  },
];

export default function PrivacyPolicy() {
  return (
    <main className="bg-surface-dim px-6 pb-20 pt-32 sm:px-8">
      <article className="mx-auto max-w-4xl rounded-3xl bg-white px-6 py-10 shadow-sm sm:px-12 sm:py-14">
        <header className="mb-10 border-b border-surface-variant pb-8">
          <span className="label-caps mb-3 block text-primary">Teal Roofing · Legal</span>
          <h1 className="display-lg text-charcoal">Privacy Policy</h1>
          <p className="mt-4 text-sm text-on-surface-variant">Last updated: June 29, 2026</p>
        </header>
        <div className="legal-policy-content">
          <section aria-labelledby="introduction">
            <h2 id="introduction">1. Introduction</h2>
            <p>Teal Roofing ("we," "us," or "our") respects your privacy and is committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website at teal-roofing.com or interact with our residential and commercial roofing services, including our SMS/text messaging program.</p>
          </section>
          {policySections.map((section) => (
            <section key={section.id} aria-labelledby={section.id}>
              <h2 id={section.id}>{section.title}</h2>
              {section.content}
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
