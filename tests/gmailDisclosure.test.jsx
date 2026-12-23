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
    expect(note.text()).toContain('checks Gmail access first');
    expect(note.text()).toContain('offline demo uses sample mail');
    expect(note.text()).toContain('Mail flags possible deals on your PC');
    expect(note.text()).toContain('opt in to saved contacts, Other Contacts, contact editing or Gmail settings');
    expect(note.text()).toContain('Calendar connects separately');
    expect(note.find('a').map((_, el) => home(el).attr('href')).get())
      .toEqual(['/privacy#merger-mail', '/privacy#optional-google', '/support#gmail-disconnect']);
    expect(home('a[href="/privacy"]').length).toBeGreaterThan(0);
    expect(home('#integrations + #start #pricing')).toHaveLength(1);
  });

  it('describes Gmail access separately from sign-in, earlier builds and Calendar', () => {
    expect(mail.find('code').text()).toBe('gmail.modify');
    expect(mail.text()).toContain('first request in your browser asks only for gmail.modify');
    expect(mail.text()).toContain('Contacts and Gmail settings are separate choices');
    expect(mail.text()).not.toMatch(/contacts\.readonly|gmail\.settings\.basic/);
    for (const page of [home, privacy, support, terms]) {
      expect(page('main').text()).not.toMatch(/gmail\.readonly|40 recent inbox messages/);
    }
    for (const id of ['merger-mail', 'optional-google', 'mail-controls', 'google-calendar']) {
      expect(privacy('#' + id)).toHaveLength(1);
      expect(privacy('a[href="#' + id + '"]').length).toBeGreaterThan(0);
    }
  });

  it('keeps review status neutral and avoids public availability or submission claims', () => {
    const notices = [home('#gmail-windows'), mail, optional, controls, help, optionsHelp, terms('#google-services').next()];
    for (const section of notices) {
      expect(section.text()).not.toMatch(/Google (?:reviews|is reviewing|approved|has approved)|under review|current Gmail review|planned|in development|submitted|approved by Google|verified by Google|now available/i);
    }
    for (const section of [home('#gmail-windows'), mail, help, terms('#google-services').next()]) {
      expect(section.text()).toContain('private testing');
      expect(section.text()).toContain('isn’t publicly available');
    }
  });

  it('separates the private account check from the offline demonstration and connected storage', () => {
    for (const term of ['Gmail profile email address in memory', 'saves no Google tokens',
      'does not read messages or contacts, send mail or change mailbox settings',
      'offline demonstration uses sample data', 'when connected to Google']) {
      expect(mail.text()).toContain(term);
    }
    expect(optional.text()).toContain('review window checks permissions and the account only');
    expect(help.text()).toContain('Remove local registration');
    expect(help.text()).toContain('leaves Google permissions in place');
    expect(help.text()).toContain('offline demo uses sample data');
    expect(optionsHelp.text()).toContain('does not import contacts, edit settings or connect Calendar');
  });

  it('distinguishes what Google permits from the deletion actions Mail performs', () => {
    expect(mail.text()).toContain('cannot bypass Trash');
    expect(mail.text()).toContain('permanent deletion of drafts with this permission. Mail does not use that action');
    expect(optional.text()).toContain('permanently deleting contacts. Mail never deletes Google contacts');
    expect(optional.text()).toContain('Removing a filter is permanent and leaves existing messages unchanged');
    expect(optional.text()).toContain('plain text removes its formatting');
    expect(help.text()).toContain('Mail does not permanently delete messages or drafts');
    expect(optionsHelp.text()).toContain('Remove local card');
    expect(optionsHelp.text()).toContain('Neither action deletes Google contacts');
  });

  it('explains the local cache, user actions, local screening and third parties', () => {
    for (const term of ['Windows secure storage', 'syncs them with Gmail', 'never sends automatically',
      'Trash', 'Discarding a synced Gmail draft', 'Automatic deal suggestions in private testing',
      'one Gmail mailbox per Merger account', 'inbox labels, headers', 'message previews on that PC',
      'Claude', 'external images', 'Limited Use']) {
      expect(mail.text()).toContain(term);
    }
    expect(controls.text()).toContain('no fixed expiry');
    expect(mail.text()).toContain('advertising, model training or lab experiments');
    expect(optional.text()).toContain('does not upload your contacts, searches or Gmail settings');
    expect(optional.text()).toContain('does not revoke access at Google or erase imported cards');
    expect(controls.text()).toContain('optional permissions and private Rolodex cards');
    expect(controls.text()).toContain('revoke access separately');
    expect(controls.text()).toContain('asks Google to revoke access');
    expect(mail.text()).toContain('does not sell or license Google user data');
  });

  it('allows one explicit extra permission at a time for the same account', () => {
    expect(optional.find('code').map((_, el) => privacy(el).text()).get())
      .toEqual(['contacts.readonly', 'contacts.other.readonly', 'contacts', 'gmail.settings.basic']);
    for (const term of ['one additional permission for the same mailbox', 'off until you choose it',
      'decline the extra access and keep Gmail connected', 'rejects incomplete permissions or a different account',
      'Other Contacts', 'only for recipient suggestions', 'saved-contact lookup without another read request',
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
    expect(calendar.text()).toContain('does not request Calendar access');
    expect(calendar.text()).toContain('does not pass message content, recipients or mailbox permissions');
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
