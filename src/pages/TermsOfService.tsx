import { Link } from 'react-router-dom';

const termsSections = [
  {
    id: 'services',
    title: '2. Services',
    content: <p>Teal Roofing provides residential, commercial, and metal roofing services, including inspections, repairs, installations, and storm damage restoration. Specific service terms, deliverables, and pricing will be outlined in individual written agreements or proposals.</p>,
  },
  {
    id: 'user-responsibilities',
    title: '3. User Responsibilities',
    content: (
      <ul>
        <li>You agree to provide accurate and complete information when using our forms or services.</li>
        <li>You are responsible for maintaining the confidentiality of any account credentials.</li>
        <li>You agree not to use our website for any unlawful purpose or in violation of these Terms.</li>
        <li>You must be at least 18 years of age to use our services or opt in to our messaging programs.</li>
      </ul>
    ),
  },
  {
    id: 'estimates-pricing',
    title: '4. Estimates & Pricing',
    content: <p>Estimates provided through our contact forms, online estimator, or on-site inspections are non-binding and subject to change based on actual job conditions. Final pricing will be confirmed in a written agreement before work begins.</p>,
  },
  {
    id: 'sms-terms',
    title: '5. SMS/Text Messaging Terms',
    content: (
      <>
        <p>Teal Roofing operates an SMS/text messaging program to communicate with customers and prospective customers. By opting in to receive SMS messages from Teal Roofing, you agree to the following terms:</p>
        <h3>a. Program Description & Use Cases</h3>
        <p>Our SMS program is used to send the following types of messages:</p>
        <p><strong>Transactional Messages:</strong> Appointment confirmations, inspection and estimate reminders, project status updates, crew arrival notifications, delivery confirmations, and account-related alerts.</p>
        <p><strong>Marketing Messages:</strong> Seasonal promotions, special offers, service updates, and event invitations.</p>
        <p>You may opt in to receive transactional messages, marketing messages, or both. Each category requires separate consent.</p>
        <h3>b. Consent</h3>
        <p>By providing your mobile phone number and checking the appropriate consent box or boxes on our forms, you expressly consent to receive recurring automated text messages from Teal Roofing. Your consent is voluntary and is not a condition of purchasing any goods or services.</p>
        <h3>c. Message Frequency</h3>
        <p>Message frequency varies based on your account activity, project status, and communication preferences. You may receive up to 10 messages per month for each category you opt in to.</p>
        <h3>d. Message and Data Rates</h3>
        <p>Message and data rates may apply. Standard messaging rates from your mobile carrier apply to messages sent and received. Teal Roofing is not responsible for fees charged by your mobile carrier, including message fees, data overage charges, or roaming charges. Please contact your carrier for details about your messaging plan.</p>
        <h3>e. How to Opt Out</h3>
        <p>You may opt out of receiving SMS messages at any time by texting STOP to any message you receive from Teal Roofing. Upon receiving your STOP request, you will receive a single confirmation message verifying your opt-out. After opting out, you will no longer receive text messages from us unless you choose to re-subscribe.</p>
        <p>Opting out of SMS will not affect other communications, such as email, unless you separately unsubscribe from those communications.</p>
        <h3>f. Support & Help</h3>
        <p>For help or questions about our SMS program, you can:</p>
        <ul>
          <li>Reply HELP to any text message from Teal Roofing.</li>
          <li>Email us at <a href="mailto:Aiden@teal-roofing.com">Aiden@teal-roofing.com</a>.</li>
          <li>Call us at <a href="tel:+18165007797">+1 (816) 500-7797</a>.</li>
        </ul>
        <h3>g. Carrier Liability Disclaimer</h3>
        <p>Mobile carriers, including AT&T, Verizon, T-Mobile, and other carriers, are not liable for delayed or undelivered messages. Message delivery is subject to effective transmission by your mobile carrier and network availability. Teal Roofing makes no guarantee that messages will be delivered or delivered within a specific time frame. Carriers are not responsible for the content of messages sent through our SMS program.</p>
        <h3>h. Age Restriction</h3>
        <p>You must be at least 18 years of age to opt in to our SMS messaging program. By opting in, you confirm that you are 18 years of age or older. If we become aware that a person under 18 has opted in to our SMS program, we will take appropriate steps to remove their information and opt them out.</p>
        <h3>i. No Sharing of SMS Opt-In Data</h3>
        <p>Your phone number and SMS opt-in consent will not be sold, rented, shared with, or disclosed to third parties for their marketing or promotional purposes. Limited sharing with service providers necessary to operate our messaging program may be permitted, subject to applicable privacy requirements. For full details on how we handle your data, please review our <Link to="/privacy-policy">Privacy Policy</Link>.</p>
      </>
    ),
  },
  {
    id: 'warranties',
    title: '6. Warranties',
    content: <p>Specific warranty terms vary by project and materials used. Warranty details will be included in your project contract. Any warranties offered by Teal Roofing will be subject to the terms and conditions specified in the applicable agreement.</p>,
  },
  {
    id: 'insurance-claims',
    title: '7. Insurance Claims',
    content: <p>While we may offer insurance claim assistance, Teal Roofing is not an insurance company or insurance adjuster. We may assist customers in documenting damage but cannot guarantee insurance claim outcomes or coverage decisions.</p>,
  },
  {
    id: 'intellectual-property',
    title: '8. Intellectual Property',
    content: <p>All content on this website, including text, graphics, logos, images, and software, is the property of Teal Roofing or its licensors and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works without written permission from the relevant rights holder.</p>,
  },
  {
    id: 'limitation-liability',
    title: '9. Limitation of Liability',
    content: <p>To the fullest extent permitted by applicable law, Teal Roofing shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our website or services, even if we have been advised of the possibility of such damages. Any limitation of liability for claims related to roofing services will apply only to the extent permitted by applicable law and the terms of the relevant project agreement.</p>,
  },
  {
    id: 'disclaimer-warranties',
    title: '10. Disclaimer of Warranties',
    content: <p>Our website and services are provided "as is" and "as available" to the extent permitted by applicable law, without warranties of any kind, either express or implied, including implied warranties of merchantability, fitness for a particular purpose, or non-infringement. Any project-specific warranties will be governed by the applicable written agreement and mandatory legal requirements.</p>,
  },
  {
    id: 'governing-law',
    title: '11. Governing Law',
    content: <p>These Terms shall be governed by and construed in accordance with the laws applicable to Teal Roofing and the services it provides, subject to any mandatory legal requirements. Any disputes shall be resolved in a court with appropriate jurisdiction and venue.</p>,
  },
  {
    id: 'changes',
    title: '12. Changes to These Terms',
    content: <p>We reserve the right to update these Terms from time to time. Changes will be posted on this page with an updated "Last updated" date. Continued use of our website after changes take effect will be subject to applicable law.</p>,
  },
  {
    id: 'contact',
    title: '13. Contact Us',
    content: (
      <>
        <p>If you have questions about these Terms of Service, contact us at:</p>
        <p><strong>Company:</strong> Teal Roofing<br /><strong>Email:</strong> <a href="mailto:Aiden@teal-roofing.com">Aiden@teal-roofing.com</a><br /><strong>Phone:</strong> <a href="tel:+18165007797">+1 (816) 500-7797</a><br /><strong>Website:</strong> teal-roofing.com</p>
        <p>For information on how we collect, use, and protect your data, please review our <Link to="/privacy-policy">Privacy Policy</Link>.</p>
      </>
    ),
  },
];

export default function TermsOfService() {
  return (
    <main className="bg-surface-dim px-6 pb-20 pt-32 sm:px-8">
      <article className="mx-auto max-w-4xl rounded-3xl bg-white px-6 py-10 shadow-sm sm:px-12 sm:py-14">
        <header className="mb-10 border-b border-surface-variant pb-8">
          <span className="label-caps mb-3 block text-primary">Teal Roofing · Legal</span>
          <h1 className="display-lg text-charcoal">Terms of Service</h1>
          <p className="mt-4 text-sm text-on-surface-variant">Last updated: June 29, 2026</p>
        </header>
        <div className="legal-policy-content">
          <section aria-labelledby="acceptance">
            <h2 id="acceptance">1. Acceptance of Terms</h2>
            <p>By accessing or using the Teal Roofing website (teal-roofing.com) and any services provided by Teal Roofing ("we," "us," or "our"), you agree to be bound by these Terms of Service. If you do not agree, please do not use our website or services. You must be at least 18 years of age to use our services, including our SMS/text messaging program.</p>
          </section>
          {termsSections.map((section) => (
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
