import MarketingMark from '../../components/MarketingMark';
import { SITE } from '../../lib/seo';
import InquiryForm from './InquiryForm';
import './contact.css';

const title = 'Contact sales for Merger Enterprise';
const description = 'Merger Enterprise is coming soon. Talk with our team about your company’s needs and custom pricing.';
const url = `${SITE}/enterprise/contact`;

export const metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { title, description, url },
};

export default function ContactSales() {
  const preview = process.env.MERGER_INQUIRY_PREVIEW === '1';
  return <div className="sales-page">
    <header className="sales-nav">
      <a className="sales-brand" href="/" aria-label="Merger home"><MarketingMark size={30} />MERGER</a>
      <a className="sales-back" href="/#enterprise"><span aria-hidden="true">←</span> Back to pricing</a>
    </header>
    <main className="sales-layout">
      <div className="sales-intro">
        <div className="sales-kicker">Merger Enterprise <span>Coming soon</span></div>
        <h1>Contact sales</h1>
        <p>Tell us how your team works on deals. We’ll use your work email to follow up about your needs and custom pricing.</p>
        <p className="sales-direct">Prefer email? <a href="mailto:hello@usemerger.com?subject=Merger%20Enterprise%20inquiry">hello@usemerger.com</a></p>
        <img src="/enterprise-skyline.svg" alt="" width="560" height="400" />
      </div>
      <div className="sales-card">
        {preview && <p className="sales-preview">Local preview · Use sample details only. Submissions go to a test inbox.</p>}
        <InquiryForm preview={preview} />
      </div>
    </main>
  </div>;
}
