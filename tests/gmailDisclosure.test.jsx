import { describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { load } from 'cheerio';
import FunnelHome from '../app/funnel/FunnelHome';
import PrivacyPage from '../app/privacy/page';
import SupportPage from '../app/support/page';
import TermsPage from '../app/terms/page';

vi.mock('next/navigation', () => ({ usePathname: () => '/', useRouter: () => ({}) }));

const home = load(renderToStaticMarkup(<FunnelHome/>));
const privacy = load(renderToStaticMarkup(<PrivacyPage/>));
const support = load(renderToStaticMarkup(<SupportPage/>));
const terms = load(renderToStaticMarkup(<TermsPage/>));
const optional = privacy('section[aria-labelledby="optional-google"]');
const calendar = privacy('section[aria-labelledby="google-calendar"]');
const optionsHelp = support('section[aria-labelledby="google-controls"]');
const mail = privacy('section[aria-labelledby="merger-mail"]');
const controls = privacy('section[aria-labelledby="mail-controls"]');
const help = support('section[aria-labelledby="gmail-disconnect"]');

describe('Gmail disclosure before sign-in', () => {
  it('labels private features outside the public integrations without moving pricing', () => {
    const note = home('#integrations #gmail-windows');
    expect(note).toHaveLength(1);
    expect(home('.integration-set').text()).not.toContain('Gmail');
    expect(note.text()).toContain('private testing');
    expect(note.text()).toContain('review and confirm every send');
    expect(note.text()).toContain('Google reviews Gmail access');
    expect(note.text()).toContain('Mail flags possible deals on your PC');
    expect(note.text()).toContain('Optional Contacts and Gmail settings are planned');
    expect(note.find('a').map((_, el) => home(el).attr('href')).get())
      .toEqual(['/privacy#merger-mail', '/privacy#optional-google', '/support#gmail-disconnect']);
    expect(home('a[href="/privacy"]').length).toBeGreaterThan(0);
    expect(home('#integrations + #start #pricing')).toHaveLength(1);
  });

  it('describes Gmail access separately from sign-in, earlier builds and Calendar', () => {
    expect(mail.find('code').text()).toBe('gmail.modify');
    expect(mail.text()).toContain('does not request Google Contacts');
    expect(mail.text()).not.toMatch(/contacts\.readonly|gmail\.settings\.basic/);
    for (const page of [home, privacy, support, terms]) {
      expect(page('main').text()).not.toMatch(/gmail\.readonly|40 recent inbox messages/);
    }
    for (const id of ['merger-mail', 'optional-google', 'mail-controls', 'google-calendar']) {
      expect(privacy('#' + id)).toHaveLength(1);
      expect(privacy('a[href="#' + id + '"]').length).toBeGreaterThan(0);
    }
  });

  it('explains the local cache, user actions, planned screening and third parties', () => {
    for (const term of ['Windows secure storage', 'syncs them with Gmail', 'never sends automatically',
      'Trash', 'Discarding a synced Gmail draft', 'Automatic deal suggestions in private testing',
      'one Gmail mailbox per Merger account', 'inbox labels, headers', 'message previews on that PC',
      'Claude', 'external images', 'Limited Use']) {
      expect(mail.text()).toContain(term);
    }
    expect(controls.text()).toContain('no fixed expiry');
    expect(controls.text()).toContain('revoke access separately');
    expect(controls.text()).toContain('asks Google to revoke access');
    expect(mail.text()).toContain('does not sell or license Google user data');
  });

  it('limits the existing review to Gmail and explains the separate proposed permissions', () => {
    expect(optional.find('code').map((_, el) => privacy(el).text()).get())
      .toEqual(['contacts.readonly', 'contacts.other.readonly', 'contacts', 'gmail.settings.basic']);
    for (const term of ['outside the current Gmail review', 'off until you choose it',
      'Other Contacts', 'permanently deleting contacts', 'without deleting contacts',
      'primary Gmail signature', 'vacation replies', 'private Rolodex', 'Windows secure storage',
      'separate from your synced Merger contacts', 'broader contact editing grant']) {
      expect(optional.text()).toContain(term);
    }
    expect(optional.find('a[href="/support#google-controls"]')).toHaveLength(1);
    expect(terms('a[href="/privacy#optional-google"]')).toHaveLength(1);
    expect(terms('a[href="/support#google-controls"]')).toHaveLength(1);
    expect(optionsHelp.text()).toContain('disconnect the mailbox');
    expect(optionsHelp.text()).toContain('can keep running after disconnection');
    expect(optionsHelp.find('a[href="#data-deletion"]')).toHaveLength(1);
  });

  it('shows the separate Calendar scopes and the impact of partial grants and imports', () => {
    expect(calendar.find('code').map((_, el) => privacy(el).text()).get())
      .toEqual(['calendar.events.owned', 'calendar.freebusy']);
    expect(calendar.text()).toContain('other capability remains unavailable');
    expect(calendar.text()).toContain('does not delete meetings already imported');
    expect(optionsHelp.find('a[href="/privacy#google-calendar"]')).toHaveLength(1);
    expect(privacy('#google-permissions')).toHaveLength(1);
  });

  it('keeps local removal, revocation and account deletion reachable', () => {
    expect(controls.find('a[href="/support#gmail-disconnect"]')).toHaveLength(1);
    expect(help.text()).toContain('Disconnect');
    expect(help.text()).toContain('Remove access');
    expect(help.find('a[href="https://myaccount.google.com/connections"]')).toHaveLength(1);
    expect(help.find('a[href="/privacy#merger-mail"]')).toHaveLength(1);
    expect(help.find('a[href="#data-deletion"]')).toHaveLength(1);
    expect(support('#data-deletion')).toHaveLength(1);
    expect(support('a[href="/privacy#deletion-and-retention"]')).toHaveLength(1);
  });
});
