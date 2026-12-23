import {cloneElement, Fragment} from 'react';
import parse, {domToReact} from 'html-react-parser';
import content from './content.json';
import FunnelMotion from './FunnelMotion';
import Purchase from './Purchase';
import PlanTabs from './PlanTabs';
import MarketingNav from '../components/MarketingNav';
import SocialLinks from '../components/SocialLinks';
import {homeJsonLd,jsonLdScript} from '../lib/seo';
import './funnel.css';
import './integration.css';
import './mobile.css';
import './verticals.css';
import './plans.css';

const offerComponents = {
  replace(node) {
    if (node.attribs?.['data-react-purchase'] != null) return <Purchase/>;
    if (node.attribs?.['data-plan-tabs'] != null) {
      return <PlanTabs>{domToReact(node.children, offerComponents)}</PlanTabs>;
    }
  },
};

function illustration(node){
 if(node.name==='img'&&node.attribs?.fetchpriority){
  const {fetchpriority,...props}=node.attribs;
  if(props.class){props.className=props.class;delete props.class;}
  return <img {...props} fetchPriority={fetchpriority}/>;
 }
}

function GmailNotice() {
 return <aside className="gmail-notice" id="gmail-windows" aria-labelledby="gmail-heading">
  <h3 id="gmail-heading">
   <img src="/funnel-v3/assets/integrations/gmail.svg" width="20" height="20" alt=""/>
   Gmail in Merger Mail for Windows
  </h3>
  <p>Merger Mail is in private testing on Windows and isn’t publicly available. The private review checks Gmail access first. You can then opt in to saved contacts, Other Contacts, contact editing or Gmail settings. Calendar connects separately.</p>
  <p>An offline demo uses sample mail to show search, drafts, replies and inbox organization. You review and confirm every send. Mail flags possible deals on your PC.</p>
  <div>
   <a href="/privacy#merger-mail">Gmail permissions and privacy</a>
   <a href="/privacy#optional-google">Optional features</a>
   <a href="/support#gmail-disconnect">Manage Gmail access</a>
  </div>
 </aside>;
}

// Build-owned, reviewed markup is server-rendered for discovery and no-JS reading.
// Account authority and billing remain in the existing application components.
export default function FunnelHome(){
 const pricing = parse(content.offerBefore+'<div data-react-purchase></div>'+content.offerAfter, offerComponents);
 const chapters = parse(content.main, {
  replace: illustration,
  transform(element, node) {
   // Keep Gmail outside the moving list of available connections.
   if (node.attribs?.['data-brand'] === 'gmail') return null;
   // Keep the section in reading and tab order, before the pinned stories.
   if (node.attribs?.id === 'integrations') {
    const integrations = cloneElement(element, {}, element.props.children, <GmailNotice/>);
    return <Fragment key="integrations">{integrations}{pricing}</Fragment>;
   }
   return element;
  },
 });
 return <FunnelMotion>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLdScript(homeJsonLd(content.faq))}}/>
  <a className="skip" href="#main">Skip to content</a>
  <div id="smooth-wrapper"><div id="smooth-content">
   <MarketingNav signupHref="/signup" checkoutLabel="Get Merger" funnel/>
   <main id="main"><span id="main-content"/>{chapters}</main>
   {parse(content.footer,{replace(node){if(node.attribs?.class==='footer-brand')return <div className="footer-brand"><a className="wordmark" href="#main"><img src="/funnel-v3/assets/merger.svg" width="23" height="29" alt=""/>MERGER</a><p>A place for your next opportunity.</p><SocialLinks/></div>;}})}
  </div></div>
 </FunnelMotion>;
}
