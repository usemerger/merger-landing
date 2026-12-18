// Playbooks added by the daily content run. Same rules as content.js: claims
// stay inside what the homepage says, use cases are illustrative composites,
// no prices, and any other company named carries a source.
// tests/playbooks.test.jsx checks this file through the combined `articles` list.

const T = { useCase: 'Use case', guide: 'Guide', list: 'List', comparison: 'Comparison' };

const WORTH_KNOWING = {
  type: 'callout',
  title: 'Worth knowing',
  text: 'Available networks, history and messaging actions vary by service. Claude features use your own Anthropic API key, billed by Anthropic. DocuSign access is through your own account.',
};

export const daily = [
  // ── 2026-10-28 ───────────────────────────────────────────────────────────
  {
    slug: 'commercial-real-estate-broker-off-market-listing-groups',
    type: T.useCase,
    audience: 'Commercial real estate',
    title: 'How a commercial real estate broker works off-market listings from a dozen WhatsApp and Telegram groups',
    description:
      'An illustrative walkthrough: off-market listings arrive in WhatsApp and Telegram broker groups. One workspace keeps the good ones, the owners and the next steps in view.',
    dek: 'Nine new listings before lunch, most of them noise, one of them exactly what a buyer asked for last month. A walkthrough of catching that one without living inside the groups.',
    published: '2026-10-28',
    readMinutes: 7,
    illustrative: true,
    sections: [
      {
        heading: 'The groups',
        blocks: [
          'Ray is a buyer-side commercial real estate broker. He represents four private buyers looking for small industrial and flex properties, and almost none of the inventory he cares about ever reaches a listing site.',
          'It shows up in chat. He sits in seven WhatsApp groups run by local brokers, three Telegram channels where off-market packages get posted, and a handful of LinkedIn threads with owners who prefer to talk one to one. On a busy morning nine new listings land before lunch.',
          'Most of them are wrong for his buyers: the wrong size, the wrong submarket, a retail strip when his buyers want loading docks. One of them is a 40,000 square foot flex building in exactly the corridor a buyer named last month. The job is to notice that one, act on it the same day, and keep track of it after the group has moved on to forty other messages.',
        ],
      },
      {
        heading: 'Where it usually breaks',
        blocks: [
          {
            type: 'list',
            items: [
              '**The good listing scrolls away.** A group posts thirty messages an hour. By the afternoon, the flex building is a long scroll up, under a debate about cap rates.',
              '**The poster is not the owner.** The listing came from another broker in the group. The owner’s name, the asking terms and the rent roll arrive later, in a private chat on a different app.',
              '**The buyer match lives in Ray’s head.** He knows which of his four buyers wants this building. Nothing written down connects the listing to that buyer.',
              '**Follow-ups depend on memory.** The co-broker said the rent roll would come Thursday. Nobody wrote that down, so nobody notices on Friday that it never came.',
              '**Paperwork starts from screenshots.** When the owner asks for a confidentiality agreement before sharing financials, the names and entity come from a screenshot of a chat.',
            ],
          },
          'None of this is a discipline problem. Group chats are built for conversation, not for keeping a short list of serious opportunities separate from everything else.',
        ],
      },
      {
        heading: 'The same morning, in one workspace',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'Every group and direct chat in one list',
                text: 'Ray connects the WhatsApp and Telegram accounts he already uses, plus LinkedIn. The broker groups, the off-market channels and his direct threads with owners sit in one list. He reads and replies from Merger, and each reply goes out on the network the conversation started on.',
              },
              {
                title: 'A suggested deal from the listing post',
                text: 'With his own Anthropic API key connected, Claude flags the flex building post as a possible deal and shows the message it came from. Ray reviews it, names it after the building and the buyer he has in mind, and files it on his Deal Desk. The other eight listings stay in the groups where they belong.',
              },
              {
                title: 'The co-broker and the owner, saved as contacts',
                text: 'The co-broker who posted the listing and the owner he later introduces in a private chat become Rolodex contacts, each linked to the message they came from. When the owner’s entity name turns out to be different from his personal name, Ray corrects the field in place.',
              },
              {
                title: 'One next step, visible',
                text: 'The deal carries one next step: get the rent roll from the co-broker by Thursday. On Friday, the desk shows the step is still open, and Ray sends a nudge in the same WhatsApp thread instead of trying to remember where the promise was made.',
              },
              {
                title: 'The confidentiality agreement, with the right names',
                text: 'When the owner asks for a confidentiality agreement, Ray opens his own DocuSign account inside Merger. His Rolodex sits beside the template, so the owner’s corrected entity name and email go in from the contact record instead of a screenshot. He reviews and sends from DocuSign as usual.',
              },
            ],
          },
        ],
      },
      {
        heading: 'What the desk looks like by Friday',
        blocks: [
          'By the end of the week Ray has four live deals on his desk, one for each building he is actively working, each with its source message, the people on both sides and one next step. The groups are still noisy. He still reads them. The difference is that the handful of listings that matter no longer depend on him scrolling back to find them.',
          'He also has something he did not have before: a record of which co-brokers send him listings that turn into real conversations. Over a few months that tells him which groups are worth the attention and which ones he can mute.',
        ],
      },
      {
        heading: 'What to capture for every listing worth a call',
        blocks: [
          'A listing deserves a record the moment it is worth picking up the phone. The record does not need to be long. It needs to answer the questions that come up again a week later, when the group has moved on and the details are hard to find.',
          {
            type: 'list',
            items: [
              '**The original post.** A link back to the message, so the asking terms and photos are one click away rather than a long scroll up a busy group.',
              '**Who posted it.** The co-broker, the group it appeared in and how to reach them directly. The poster is usually the fastest route to the owner.',
              '**Who owns it.** The owner’s name and, as soon as you learn it, the entity that holds the property. They are often not the same.',
              '**Which buyer it is for.** One line naming the buyer you have in mind and why: size, submarket, use. If no buyer fits, it probably does not need a record.',
              '**What you are waiting for.** The rent roll, the survey, a tour date. Write who promised it and when.',
              '**One next step.** A verb and a rough date. Call the owner Tuesday. Send the confidentiality agreement once the entity is confirmed.',
            ],
          },
          'Six fields is enough. The point is not to build a database of every post in every group. It is to make sure the handful of listings you are actually working never depend on memory.',
        ],
      },
      {
        heading: 'Questions brokers usually ask',
        blocks: [
          '**Do I have to leave the groups?** No. The groups are where the inventory is. The workspace sits on top of the chats you already use, and you keep reading and replying in them.',
          '**Will the other brokers know?** Replies go out on the network the conversation started on, from your own account, so the other side sees a normal message from you.',
          '**Does Claude decide which listings matter?** No. Claude can flag posts that look like possible deals and show you the message behind each one. You decide what gets filed, and anything you do not file stays in the chat.',
          '**What about listings that come by phone?** You can still add a deal by hand. The value of starting from the message is the link back to the source, which a phone call does not have, so a short note on the deal is the next best thing.',
        ],
      },
      {
        heading: 'A habit that works with or without software',
        blocks: [
          'If you broker off-market property from group chats, the core habit is simple. The moment a listing is worth a phone call, take it out of the group. Give it a name, attach the original post, write down who posted it and who owns it, and write one next step. Everything else can stay in the chat.',
          'Merger is built around that habit: the conversation stays where it is, and the few that matter get a home on the desk. For the weekly side of it, see [how to run a 30-minute deal review](/playbooks/run-a-weekly-deal-review-from-your-messages).',
          WORTH_KNOWING,
        ],
      },
    ],
  },

  {
    slug: 'send-an-nda-without-retyping-names-from-chat',
    type: T.guide,
    audience: 'All dealmakers',
    title: 'The NDA checklist for deals that start in chat: right name, right entity, right email',
    description:
      'A practical checklist for preparing an NDA when the deal started in WhatsApp, Telegram or LinkedIn: where the right details are, what to confirm, and how to avoid retyping.',
    dek: 'The fastest way to look careless in front of a counterparty is an NDA with the wrong company name on it. Here is how to get the details right when every one of them came from a chat.',
    published: '2026-10-28',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'Why NDAs go wrong in messaging-first deals',
        blocks: [
          'When a deal starts by email, the other side’s name, title and company sit in a signature block. When a deal starts in a messaging app, those details are scattered. The first name is on the chat. The surname came in the introduction. The legal entity was mentioned once, in passing, in a voice note or a later message. The email address was shared in a different app entirely.',
          'So when it is time for an NDA, most people reconstruct the counterparty from screenshots and memory. That is where the mistakes come from: a holding company that is not the signing entity, a personal email instead of a work one, a surname spelled the way it sounded on a call.',
          'None of these are legal disasters on their own. Each one costs a day, a re-send, and a little credibility at the exact moment the other side is deciding how seriously to take you.',
        ],
      },
      {
        heading: 'The checklist',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'Confirm the signing entity, in writing',
                text: 'Ask directly which entity should sign, and ask in the same chat where the deal is happening so the answer is on the record. The person you talk to and the company that signs are often different.',
              },
              {
                title: 'Confirm the signer and their title',
                text: 'The person you have been messaging may not be the one with authority to sign. Ask who signs, and get the name spelled out rather than taken from a display name.',
              },
              {
                title: 'Get the email they want documents sent to',
                text: 'Do not assume the address from the introduction is the right one for signatures. Many people prefer a work address for documents and a personal one for chat.',
              },
              {
                title: 'Note who introduced them',
                text: 'If the introducer needs to be copied, named in the agreement or simply thanked once it is signed, you will want to know who it was without scrolling back.',
              },
              {
                title: 'Save it all in one record before you open the template',
                text: 'Put the entity, signer, title and email in a single contact record first. Then fill the document from that record. Filling the template straight from five chats is how details get crossed between two counterparties.',
              },
              {
                title: 'Read the names back before you send',
                text: 'A ten-second check of every name and email against the record catches most errors. It is the cheapest step on the list.',
              },
            ],
          },
        ],
      },
      {
        heading: 'Where each detail usually lives',
        blocks: [
          {
            type: 'table',
            head: ['Detail', 'Where it usually turns up', 'What to watch for'],
            rows: [
              ['First and last name', 'The introduction message', 'Display names that are nicknames or initials'],
              ['Company or signing entity', 'A later message, or a deck shared in chat', 'Holding companies and funds that differ from the brand name'],
              ['Title', 'Their LinkedIn profile or the intro', 'Titles that changed since the intro was made'],
              ['Email for documents', 'Often a different app from the deal chat', 'Personal addresses used for chat but not for signing'],
              ['Introducer', 'The first message in the thread', 'Forgetting them once the deal moves to direct messages'],
            ],
          },
        ],
      },
      {
        heading: 'A worked example',
        blocks: [
          'Say a broker introduces you on LinkedIn to the owner of a logistics business. You move to WhatsApp with the owner. A week later he mentions that the business is held by a family holding company, and he shares a work email in a Telegram message to your colleague.',
          'Without a record, the NDA goes out addressed to the owner personally, at the email from the LinkedIn intro, naming the trading name of the business. The owner’s lawyer sends it back. With a record, you would have saved the owner from the intro, added the holding company and the work email when each appeared, and filled the document once.',
          'This example is illustrative. The pattern is common: the details arrive in pieces, in different apps, over days.',
        ],
      },
      {
        heading: 'Five mistakes that cost a day',
        blocks: [
          {
            type: 'list',
            items: [
              '**Using the brand name as the party.** The business your counterparty talks about is often a trading name. The signing party is the company or fund that owns it. Ask.',
              '**Sending to the chat email.** The address someone shared in passing may be one they rarely check. A document that sits unopened for three days looks like a deal that has gone cold.',
              '**Crossing two counterparties.** When two buyers are in play on the same deal, details copied from screenshots get mixed up. Filling each agreement from its own contact record prevents it.',
              '**Forgetting the second signer.** Some entities need two signatures. Ask once, early, and note it on the record.',
              '**Losing the thread of the change.** A counterparty corrects their entity name in a message. You fix it on the document but not in your notes, and the next document goes out with the old name.',
            ],
          },
        ],
      },
      {
        heading: 'When the other side sends their own NDA',
        blocks: [
          'Often the counterparty wants to use their own form. The checklist still applies, just in reverse. Before you sign, check that your own entity, signer and email are right on their document, and save their version of their entity name on your contact record. Whatever they call themselves on paper is what your next document should say too.',
          'Keep the conversation where the agreement was discussed. If a question about a clause comes up later, the context for why you agreed to it is in that thread, and a link from the deal record back to it saves a search across apps.',
          'And keep your own review step. Whoever drafted it, a person should read every NDA before it is signed or sent. This checklist is about getting the details right, not a substitute for advice from your own counsel on the terms.',
        ],
      },
      {
        heading: 'How Merger handles it',
        blocks: [
          'In Merger, names, emails, phone numbers and company details shared in an introduction can become Rolodex fields, each linked to the message it came from so you can check the source. When the signing entity or email changes, you correct the field in place.',
          'Your own DocuSign account opens inside Merger with your Rolodex beside the template, so you insert the counterparty’s details from the contact record instead of retyping them. You review the document and send it from DocuSign as usual. Merger does not send anything on its own.',
          'For the habit that makes this work, see [how to turn every introduction into a contact record](/playbooks/turn-introductions-into-contact-records).',
          WORTH_KNOWING,
        ],
      },
    ],
  },

  // ── 2026-10-29 ───────────────────────────────────────────────────────────
  {
    slug: 'follow-up-messages-that-restart-a-quiet-deal',
    type: T.list,
    audience: 'All dealmakers',
    title: '7 follow-up messages that restart a quiet deal conversation',
    description:
      'Seven short follow-ups for when a buyer, seller or founder goes quiet on WhatsApp, Telegram or LinkedIn, with when to send each and what to avoid.',
    dek: 'Most deals do not die with a no. They die with a silence nobody followed up on. Here are seven messages that get the conversation moving again, and when each one fits.',
    published: '2026-10-29',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'Why quiet threads matter more in chat',
        blocks: [
          'In a messaging-first deal there is no out-of-office reply and no email chain to forward. A counterparty who stops answering simply drifts down the list, under group chats and newer conversations. A week later you notice, and by then the silence has a reason you cannot see.',
          'The fix is not to chase harder. It is to send the right kind of follow-up at the right time, in the app the other side already uses, and to know which threads are quiet before they go cold. The messages below are short on purpose. In chat, a long follow-up reads like pressure.',
          'A useful rule: if a live deal has had no reply for five working days, it gets one of these today.',
        ],
      },
      {
        heading: '1. The specific question',
        blocks: [
          '**When to use it:** the other side went quiet after you sent something long, like terms, a deck or a list of questions.',
          '**The message:** “Quick one on the numbers you sent: is the 2024 revenue figure before or after the one-off contract?”',
          'A single, easy question is far simpler to answer than a vague check-in. It also shows you actually read what they sent. Pick the question that matters most and leave the rest for the call.',
        ],
      },
      {
        heading: '2. The useful update',
        blocks: [
          '**When to use it:** you have something new to share, even something small.',
          '**The message:** “Spoke to the lender this morning. They are comfortable with the structure we discussed. Still keen on a call this week?”',
          'Follow-ups that carry information get replies. Follow-ups that only ask for information often do not. If you have nothing new, it is usually better to wait a day and find something than to send an empty nudge.',
        ],
      },
      {
        heading: '3. The easy yes or no',
        blocks: [
          '**When to use it:** you suspect interest has cooled and you would rather know.',
          '**The message:** “Totally fine if the timing is off. Should I keep you in the loop on this one, or park it for now?”',
          'Giving someone an easy way to say no often gets you a yes, or at least an honest answer. Either is better than a silent pipeline. A clear pass also frees you to spend the time on a buyer who is still in.',
        ],
      },
      {
        heading: '4. The calendar offer',
        blocks: [
          '**When to use it:** the conversation has gone back and forth for a while and needs a call to move forward.',
          '**The message:** “Easier to talk this through? I have Tuesday at 10 or Wednesday at 3, your time.”',
          'Two concrete options beat “let me know when works.” Name the time zone. If they are in a different region, offer one slot that is friendly to their morning.',
        ],
      },
      {
        heading: '5. The introducer loop',
        blocks: [
          '**When to use it:** the deal came through an introduction, and both the counterparty and the introducer have gone quiet.',
          '**The message to the introducer:** “Thanks again for connecting me with Priya. We had a good first exchange, then it went quiet. Any sense of whether the timing changed on their side?”',
          'Introducers usually know more than they say, and most want their intros to work. Keep it light, and never ask them to chase on your behalf. This only works if you recorded who made the introduction when it happened. [Here is a simple way to do that](/playbooks/turn-introductions-into-contact-records).',
        ],
      },
      {
        heading: '6. The deadline that is real',
        blocks: [
          '**When to use it:** there is an actual date: another buyer, a lender cutoff, a seller who wants to decide by month end.',
          '**The message:** “Heads up: the seller wants to choose a buyer by the 15th. If you are still interested, can we get your indication by the 10th?”',
          'Only use real deadlines. An invented one works once and costs trust for every deal after it. When the date is genuine, saying it plainly is a favour to the other side.',
        ],
      },
      {
        heading: '7. The clean close',
        blocks: [
          '**When to use it:** you have followed up twice with nothing back.',
          '**The message:** “I will take this off my list for now. If anything changes on your side, message me here and we will pick it up.”',
          'This is not a guilt trip. It closes the loop politely, keeps the door open, and lets you remove the deal from your active list with a clear conscience. A surprising number of people reply to this one.',
        ],
      },
      {
        heading: 'Three follow-ups to stop sending',
        blocks: [
          {
            type: 'list',
            items: [
              '**“Just checking in.”** It asks the other side to do the work of remembering what you wanted.',
              '**“Bumping this.”** In a chat app, the bump is visible. It reads as impatience, not organization.',
              '**The app switch.** Moving a quiet WhatsApp conversation to email, or a LinkedIn thread to a phone call, without asking. Follow up where they last answered.',
            ],
          },
        ],
      },
      {
        heading: 'How to know which threads are quiet',
        blocks: [
          'The hard part is not writing the follow-up. It is noticing that a thread went quiet before a week has passed. When the deal lives across five apps, each with its own unread badge, nothing tells you that the buyer on LinkedIn has not replied since Tuesday.',
          'A short weekly pass fixes most of it: list every live deal, note when the other side last replied, and send one of the messages above to anything quiet for five working days. [Our 30-minute weekly review](/playbooks/run-a-weekly-deal-review-from-your-messages) walks through it.',
          'In Merger, the conversations you connect sit in one list, and each deal on the Deal Desk keeps its source conversation and one next step. Reviewing the desk shows which deals are waiting on the other side, and you reply from Merger on the network the conversation started on. You write and send every follow-up yourself.',
          WORTH_KNOWING,
        ],
      },
    ],
  },

  {
    slug: 'pinned-chats-vs-starred-messages-vs-deal-desk',
    type: T.comparison,
    audience: 'All dealmakers',
    title: 'Pinned chats, saved messages or a deal desk: three ways to track live deals in chat',
    description:
      'Most dealmakers track live deals with pinned chats or saved messages. How those built-in tools compare with a deal desk, and when each one is enough.',
    dek: 'Before anyone buys software, they pin chats and save messages. Both work for a while. Here is what each is good at, where each breaks, and what a deal desk adds.',
    published: '2026-10-29',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'The short version',
        blocks: [
          {
            type: 'table',
            head: ['Method', 'Good at', 'Where it breaks'],
            rows: [
              ['Pinned chats', 'Keeping a few live conversations at the top of one app', 'Works per app; a deal with people in three apps needs three pins'],
              ['Saved or starred messages', 'Marking the one message with the price or the terms', 'Saves a message, not a deal; no next step, no people, no status'],
              ['A deal desk', 'One list of deals, each with its conversation, people and next step', 'Needs a habit of filing the deals that matter'],
            ],
          },
          'Features and limits for pinning and saving vary by app and change over time. The comparison below is about how each method fits a deal, not about any one app’s settings.',
        ],
      },
      {
        heading: 'Pinned chats',
        blocks: [
          'Pinning is the first tool almost every dealmaker reaches for, and it is a good one. A pinned chat stays at the top of the list no matter how many group messages arrive. If your three live deals each live in one WhatsApp chat, pinning those three is a working pipeline.',
          'It breaks in two ways. First, pins are per app. The seller is pinned in WhatsApp, the buyer in Telegram, the lender is a LinkedIn thread with no pin at all. To see one deal you open three apps. Second, most apps cap how many chats you can pin, and even where they do not, a pin says nothing about what happens next. Ten pinned chats look the same whether the deal is about to sign or has been quiet for three weeks.',
          '**Enough when:** you run a handful of deals, each mostly in one app, and you can remember the next step for each.',
        ],
      },
      {
        heading: 'Saved and starred messages',
        blocks: [
          'Saving a message is the second habit: star the one with the agreed price, the LOI terms or the email address from an intro. It solves a real problem. The detail you need is one tap away instead of a long scroll up the thread.',
          'But a saved message is a bookmark, not a record. It does not know which deal it belongs to, who else is involved, or what you promised to do next. Over a few months the saved list becomes a mix of prices, addresses, jokes you meant to reply to and terms from deals that closed long ago. And like pins, saved messages live inside one app, so the price in WhatsApp and the counteroffer in Telegram never sit side by side.',
          '**Enough when:** you mainly need to find one detail again, and the deal itself is simple to keep in your head.',
        ],
      },
      {
        heading: 'A deal desk',
        blocks: [
          'A deal desk starts from the deal rather than the chat. Each deal is one record: the conversations it came from, the people on each side, and one next step. The chats stay where they are. The desk is the list you look at when you want to know where things stand.',
          'In Merger, the messaging accounts you connect sit in one list. With your own Anthropic API key connected, Claude can flag a message that looks like a possible deal and show you where it came from. You review it and decide whether it goes on the Deal Desk. People from introductions can become Rolodex contacts linked to the message they came from, and your own DocuSign account opens inside Merger with those contacts beside your template.',
          'The cost is a habit. Someone has to decide which conversations are deals, and a desk full of maybes is as noisy as a chat list. The habit that works: file a deal the day it is worth a phone call, and dismiss suggestions that are not.',
          '**Better when:** deals involve people in more than one app, you run more than a handful at once, or someone else (a partner, a seller, an investment committee) asks where things stand.',
        ],
      },
      {
        heading: 'Side by side',
        blocks: [
          {
            type: 'table',
            head: ['Need', 'Pinned chats', 'Saved messages', 'Deal desk'],
            rows: [
              ['See all live deals at once', 'Per app only', 'No', 'Yes'],
              ['Keep the key detail findable', 'Scroll the chat', 'Yes, per app', 'The source conversation stays attached'],
              ['Know the next step', 'In your head', 'In your head', 'Written on the deal'],
              ['People in more than one app', 'One pin per app', 'One save per app', 'One deal, every conversation'],
              ['Spot a deal that went quiet', 'Only if you look', 'No', 'Visible in a weekly review'],
              ['Fill documents with the right names', 'Retype', 'Copy from the saved message', 'From contact records'],
            ],
          },
        ],
      },
      {
        heading: 'Using them together',
        blocks: [
          'These are not either-or. Plenty of people keep pinning the two or three chats they answer every day and saving the odd message, while the desk holds the full list. The difference is which one you trust when someone asks for your pipeline.',
          'A simple test: could you list every live deal, who is on the other side and the next step for each, in under two minutes and without opening a chat app? If yes, your pins are doing the job. If no, the deals have outgrown them. [Eight more signs](/playbooks/signs-your-deal-pipeline-has-outgrown-your-phone) are worth a look.',
        ],
      },
      {
        heading: 'How to move from pins to a desk without losing anything',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'List what is pinned', text: 'Go app by app and write down every pinned chat that is a live deal. Ignore the ones that are just people you talk to often.' },
              { title: 'Group by deal, not by app', text: 'A seller in WhatsApp and two buyers in Telegram are one deal. Give it one name.' },
              { title: 'Pull the saved details in', text: 'For each deal, find the saved messages that matter (price, terms, contact details) and attach or note them on the deal.' },
              { title: 'Write one next step', text: 'A verb and a rough date. If you cannot write one, the deal may already be stalled.' },
              { title: 'Unpin what the desk now holds', text: 'Keep pins for the chats you answer every day. Let the desk be the pipeline.' },
            ],
          },
          WORTH_KNOWING,
        ],
      },
    ],
  },

  // ── 2026-10-30 ───────────────────────────────────────────────────────────
  {
    slug: 'independent-sponsor-founder-conversation-across-three-apps',
    type: T.useCase,
    audience: 'Independent sponsors',
    title: 'How an independent sponsor keeps one founder conversation together across LinkedIn, WhatsApp and Signal',
    description:
      'An illustrative walkthrough: a founder sale starts on LinkedIn, moves to WhatsApp, then to Signal. How one workspace keeps the deal, the people and the next step together.',
    dek: 'The deal started on LinkedIn. Two weeks later it lives in three apps, and the one message that matters is sitting in the app nobody checked.',
    published: '2026-10-30',
    readMinutes: 7,
    illustrative: true,
    sections: [
      {
        heading: 'The founder',
        blocks: [
          'Marcus is an independent sponsor. He has no committed fund. He finds a business, negotiates the deal, then brings in equity partners to close it. That means his pipeline is a handful of founder conversations at a time, and each one is worth months of work.',
          'In early spring he sends a LinkedIn message to the founder of a regional commercial cleaning company. The founder, Dana, replies a week later: she is open to a conversation about a sale, not this year, maybe next. Marcus books a call.',
          'After the call Dana says it is easier to text her on WhatsApp. Two weeks later, after a second call with her accountant on the line, she asks to move the conversation to Signal because that is where she talks to her advisors. Nothing about this is unusual. Founders pick the app they are comfortable with, and they change their minds.',
        ],
      },
      {
        heading: 'Where it usually breaks',
        blocks: [
          {
            type: 'list',
            items: [
              '**The history splits three ways.** The first conversation about why she might sell is on LinkedIn. Her rough revenue numbers are on WhatsApp. The question about terms is on Signal. No single app holds the whole story.',
              '**The important message lands in the quiet app.** Marcus checks WhatsApp twenty times a day. Signal he opens once a week. Dana’s question, “before we go further, can we talk terms on Friday?”, sits unread for two days.',
              '**The accountant is a name in a voice call.** Dana’s accountant joined the second call. His email came in a WhatsApp message afterwards, and it is now a long scroll up.',
              '**Partners ask for a summary he has to rebuild.** When an equity partner asks where things stand, Marcus scrolls three apps to piece together a timeline he already lived through.',
            ],
          },
          'None of this is a lack of discipline. Each app is built to hold its own conversations, not to hold a deal that moves between them.',
        ],
      },
      {
        heading: 'The same three weeks, in one workspace',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'All three apps in one list',
                text: 'Marcus connects the LinkedIn, WhatsApp and Signal accounts he already uses. Dana’s three threads sit in the same list as everything else, newest first. When her Signal message arrives it shows up where he is already looking, and he replies on Signal from the same screen.',
              },
              {
                title: 'A suggested deal, reviewed before it is filed',
                text: 'With his own Anthropic API key connected, Claude flags the LinkedIn thread as a possible deal and shows the message behind the suggestion. Marcus reviews it, names it “Commercial cleaning, founder sale” and files it on his Deal Desk. Nothing goes on the desk until he approves it.',
              },
              {
                title: 'One deal, every conversation',
                text: 'As the conversation moves to WhatsApp and then to Signal, Marcus attaches each thread to the same deal. The deal now carries the whole history, in order, whichever app each part happened in.',
              },
              {
                title: 'The accountant becomes a contact',
                text: 'The WhatsApp message with the accountant’s details becomes a Rolodex contact, linked to the message it came from and to the deal. When the accountant later sends a corrected email address, Marcus updates the record instead of creating a second one.',
              },
              {
                title: 'One next step, written on the deal',
                text: 'After the second call the deal carries a single next step: answer Dana’s terms question by Friday. When Friday comes, the step is in front of him, and so is the Signal thread it came from.',
              },
            ],
          },
        ],
      },
      {
        heading: 'When the partner asks for an update',
        blocks: [
          'Three weeks in, an equity partner Marcus has worked with before asks where the cleaning company stands. In the old way of working, the answer would be a twenty-minute scroll and a long voice note.',
          'Instead Marcus opens the deal. The first LinkedIn exchange, the revenue numbers from WhatsApp and the terms question from Signal are all attached, in order. The accountant is a contact on the deal. The next step is dated. He writes a five-line summary and sends it on the app the partner prefers.',
          'When it is time for a mutual NDA before Dana shares her financials, Marcus opens his own DocuSign account inside Merger. Dana’s and the accountant’s details come from the Rolodex rather than from a screenshot. He reviews the envelope and sends it from DocuSign as usual.',
        ],
      },
      {
        heading: 'What to do when a conversation changes apps',
        blocks: [
          'Whether or not you use software for it, the moment a founder says “text me here instead” is the moment the deal is most likely to split. A short routine keeps it whole.',
          {
            type: 'list',
            items: [
              '**Reply in the new app the same day.** A short “got it, talk here from now on” confirms the switch and puts the first message in the new thread.',
              '**Write a one-line handover.** Note where the last useful detail lives: “revenue figures in WhatsApp, Apr 12”. Future you will thank you.',
              '**Move the people, not just the chat.** If an advisor or accountant joined along the way, save their details now, with a note on where they came from.',
              '**Keep the next step in one place.** Not in each app. One place, with a date.',
              '**Check the quiet app on purpose.** If a founder moved to an app you rarely open, add it to the apps you check every morning until the deal is done.',
            ],
          },
        ],
      },
      {
        heading: 'Questions sponsors usually ask',
        blocks: [
          '**Do I have to ask founders to change apps?** No. The point is the opposite. You meet them where they are, and the workspace keeps the deal together behind the scenes.',
          '**Does Claude decide which conversations are deals?** No. Claude can flag a thread that looks like a possible deal and show you why. You decide what gets filed, and everything else stays in your inbox.',
          '**What if part of the conversation happened on a call?** Add a short note to the deal after the call. The messages carry the written history; the note carries what was said out loud.',
          '**Can I still reply from the original apps on my phone?** Yes. Your accounts stay yours. Merger sits on top of the apps you already use.',
        ],
      },
      {
        heading: 'The habit underneath',
        blocks: [
          'Deals with founders are long, personal and spread across whatever app the founder likes this month. The habit that keeps them intact is simple: one deal, one record, every conversation attached, one dated next step. For the weekly side of it, see [how to run a 30-minute deal review](/playbooks/run-a-weekly-deal-review-from-your-messages), and for writing a next step that actually moves, see [the guide to next steps](/playbooks/write-a-next-step-for-every-deal).',
          WORTH_KNOWING,
        ],
      },
    ],
  },

  {
    slug: 'write-a-next-step-for-every-deal',
    type: T.guide,
    audience: 'All dealmakers',
    title: 'How to write a next step for every deal, and why the date matters more than the step',
    description:
      'A practical guide for dealmakers who work from chat: what a good next step looks like, who owns it, how to date it, and what to do when you cannot write one.',
    dek: 'Count your live deals. Now count the ones with a clear next step. The gap between those two numbers is where a pipeline leaks.',
    published: '2026-10-30',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'The quick test',
        blocks: [
          'Write down every deal you would call live today. Then, next to each one, write the very next thing that has to happen, who has to do it and by when.',
          'Most people who run deals from chat find that a third or more of their list has no clear answer. Those are not slow deals. They are deals waiting on something nobody wrote down: a buyer waiting on numbers, a seller waiting on a call back, an NDA nobody sent.',
          'The fix is one rule. Every live deal gets exactly one next step, and a date. This guide covers how to write them so they are useful, and what to do with the deals where you cannot.',
        ],
      },
      {
        heading: 'What a good next step looks like',
        blocks: [
          'A next step is a single action that moves the deal forward. It has four parts.',
          {
            type: 'list',
            items: [
              '**A verb.** Send, call, ask, chase, decide. “Follow up” is not a verb you can do; “ask the seller for the 2025 P&L” is.',
              '**One owner.** You, or a named person on the other side. If the step is theirs, the real step is yours: when you will check.',
              '**A date.** Not “soon”. A day of the week is enough.',
              '**Where it happens.** The app or the thread. “Reply in the Telegram thread” saves you hunting for it on the day.',
            ],
          },
          {
            type: 'table',
            head: ['Weak', 'Strong'],
            rows: [
              ['Follow up with buyer', 'Send the buyer the updated numbers on WhatsApp by Tuesday'],
              ['Waiting on seller', 'Check with the seller on Thursday if the rent roll has not arrived'],
              ['NDA', 'Send the mutual NDA from DocuSign once the entity name is confirmed, Wednesday'],
              ['Circle back', 'Ask the founder on Signal whether Friday works for a terms call'],
            ],
          },
        ],
      },
      {
        heading: 'Why the date matters more than the step',
        blocks: [
          'A step without a date is a wish. It sits on the list looking active while the other side quietly assumes you lost interest.',
          'The date does two jobs. It tells you when to act, and it tells you when a deal has gone quiet. If the date passes and nothing happened, you have learned something, and you learned it on the day rather than three weeks later.',
          'Dates can be rough. “This week” is better than nothing, and “Tuesday” is better than “this week”. What matters is that a date exists, so a missed one is visible.',
        ],
      },
      {
        heading: 'Only one',
        blocks: [
          'It is tempting to write a list of five things for a deal. Resist it. Five steps means none of them is the next one, and the list goes stale the moment the first is done.',
          'Write the one action that unblocks everything else. When it is done, write the next one. The record of finished steps becomes the history of the deal, and the open step is always the answer to “where are we?”.',
        ],
      },
      {
        heading: 'When you cannot write one',
        blocks: [
          'Sometimes you sit down to write the next step and nothing comes. That is useful information. Usually it means one of three things.',
          {
            type: 'list',
            items: [
              '**The deal is waiting on the other side, and you have not set a check.** Write the check: “ask the buyer on Friday if the committee met”.',
              '**The deal is over and nobody said so.** Close it. A short, polite message to the other side keeps the relationship warm and your list honest.',
              '**You do not know what the other side wants.** Then the next step is a question. Ask it.',
            ],
          },
          'A deal with no possible next step does not belong on the live list. Move it off, and keep the conversation in your inbox for the day it comes back.',
        ],
      },
      {
        heading: 'Keep the step next to the conversation',
        blocks: [
          'The most common reason next steps get lost is that they live somewhere different from the deal: a notes app, a paper pad, the back of your mind. When the date comes, you have the step but not the context, or the context but not the step.',
          'Put the step where the conversation is. In Merger that is the deal on your Deal Desk, with the source conversations attached, so the step and the thread it came from are on the same screen. Claude can flag messages that look like a possible deal; you approve what gets filed and you write the next step. The same habit works with a spreadsheet, as long as each row links back to the right chat.',
        ],
      },
      {
        heading: 'Make it a weekly habit',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Once a week, list every live deal', text: 'Every deal, every app. If you need to scroll a chat to remember a deal exists, it is a sign the list needs a home.' },
              { title: 'Check every date', text: 'Anything past its date gets action today or an honest new date.' },
              { title: 'Write the missing steps', text: 'Every deal without a step gets one, or comes off the list.' },
              { title: 'Look one week ahead', text: 'Which steps need a document, a number or a person you have not lined up yet?' },
            ],
          },
          'It takes about half an hour. The full routine is in [the 30-minute weekly deal review](/playbooks/run-a-weekly-deal-review-from-your-messages), and [these follow-up messages](/playbooks/follow-up-messages-that-restart-a-quiet-deal) help when a date has already slipped.',
          WORTH_KNOWING,
        ],
      },
    ],
  },

  // ── 2026-10-31 ───────────────────────────────────────────────────────────
  {
    slug: 'weekly-buyer-update-for-your-seller',
    type: T.list,
    audience: 'Business brokers and M&A advisors',
    title: '8 lines for a weekly buyer update that answers “where are we?” before the seller asks',
    description:
      'A short weekly update a broker or advisor can send a seller, line by line, built from buyer conversations spread across WhatsApp, LinkedIn and Telegram.',
    dek: 'Sellers do not want a report. They want to know the deal is moving. Eight lines, sent on the same day every week, do more for the relationship than a long call.',
    published: '2026-10-31',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'Why the question keeps coming',
        blocks: [
          'Every seller asks it eventually, usually by text and usually at an awkward moment: “Where are we with buyers?” It is a fair question. They have handed you something they spent years building, and from their side the process is silent.',
          'The trouble is that the honest answer is scattered. One buyer is on WhatsApp, another prefers LinkedIn messages, a third sits in a Telegram group with two other advisors. Pulling a straight answer together takes twenty minutes of scrolling, and the seller can hear the hesitation.',
          'The fix is to answer before they ask. A weekly update, sent on the same day, in the app the seller already uses, turns the anxious text into a routine. Here are the eight lines that make it work. Each one is a single sentence. If a line has nothing new, say so in four words and move on.',
        ],
      },
      {
        heading: '1. The headline',
        blocks: [
          '**What it says:** one sentence on the state of the process. “Three buyers still active, one new, one dropped.”',
          'Lead with the number. Sellers read the first line and skim the rest, so the first line should stand on its own. If the week was quiet, say that too. “Quiet week, nothing lost” is reassuring when it is true.',
        ],
      },
      {
        heading: '2. Who is new',
        blocks: [
          '**What it says:** any buyer who entered the process this week, described by type, not by name unless the seller has agreed. “A regional operator who already owns two similar businesses.”',
          'Keep it to what the seller needs to judge fit. The full profile can wait for the call.',
        ],
      },
      {
        heading: '3. Who moved forward',
        blocks: [
          '**What it says:** the buyers who took a real step. Signed the NDA, asked for the next set of numbers, booked a site visit.',
          'Only count steps the buyer took, not steps you took. “I sent the deck to five buyers” is activity. “Two asked follow-up questions about customer concentration” is progress.',
        ],
      },
      {
        heading: '4. Who went quiet',
        blocks: [
          '**What it says:** any buyer with no reply for a week, and what you are doing about it. “One buyer quiet since last Thursday. I followed up Monday and will close the loop Friday if nothing comes back.”',
          'Sellers find silence more worrying than bad news. Naming the quiet buyer, with a plan, shows you are watching. [Seven follow-ups that restart a quiet thread](/playbooks/follow-up-messages-that-restart-a-quiet-deal) can help with the plan.',
        ],
      },
      {
        heading: '5. Who dropped out, and why',
        blocks: [
          '**What it says:** any buyer who passed, with the reason they gave. “The family office passed. They want a business that does not depend on the owner for sales.”',
          'This is the most useful line in the update. A pattern in the reasons tells the seller something about how the business reads from outside, and it often comes up in pricing talks later.',
        ],
      },
      {
        heading: '6. The questions buyers are asking',
        blocks: [
          '**What it says:** the one or two questions that keep coming up. “Two buyers asked how many customers make up half of revenue.”',
          'Repeated questions are a to-do list for the seller. If three buyers ask the same thing, the answer belongs in the materials, not in individual replies.',
        ],
      },
      {
        heading: '7. What you need from the seller',
        blocks: [
          '**What it says:** a specific request with a date. “Could you send the customer list by revenue band by Wednesday?”',
          'One request is better than four. If you need more, pick the item that unblocks the most buyers and save the rest for next week.',
        ],
      },
      {
        heading: '8. What happens next week',
        blocks: [
          '**What it says:** the one or two things you expect to happen before the next update. “Site visit with the operator on Tuesday. First indications of interest due Friday.”',
          'This line sets expectations, so next week’s update has something to report against. If a date slips, the next update says so plainly.',
        ],
      },
      {
        heading: 'A sample update',
        blocks: [
          '“Quick Friday update. Three buyers active, one new, one dropped. New: a regional operator who owns two similar businesses. Moved forward: two buyers asked about customer concentration, one booked a site visit for Tuesday. Quiet: one buyer since Thursday; I followed up Monday. Dropped: the family office, because sales still run through you. Could you send the customer list by revenue band by Wednesday? Next week: site visit Tuesday, first indications due Friday.”',
          'That is under a hundred words. It fits in one message, in whatever app the seller texts you on.',
        ],
      },
      {
        heading: 'Where the update comes from',
        blocks: [
          'The update is only as easy as the record behind it. If each buyer lives in a different app, writing those eight lines means opening every app and scrolling. That is the twenty minutes the seller can hear.',
          'Two habits make it quick. Keep one line per buyer with the last thing they said and the date. And keep each buyer conversation attached to the deal, so you reread what they actually wrote instead of what you remember.',
          'In Merger, the messaging accounts you connect sit in one list, and a deal on the Deal Desk keeps the conversations it came from, the people on each side and one next step. Writing the Friday update becomes a read of one deal rather than a tour of five apps. You still write and send the update yourself. A [30-minute weekly review](/playbooks/run-a-weekly-deal-review-from-your-messages) is a good place to do it.',
          WORTH_KNOWING,
        ],
      },
    ],
  },

  {
    slug: 'broker-group-chats-mute-folders-or-deal-desk',
    type: T.comparison,
    audience: 'Buyers and brokers in listing groups',
    title: 'Muting, folders or a deal desk: three ways to work deal flow from broker group chats',
    description:
      'Listing groups on Telegram and WhatsApp surface deals early and bury them fast. How muting, chat folders and a deal desk compare, and when each one is enough.',
    dek: 'A busy broker group can post nine listings before breakfast and two hundred messages by lunch. Here is how the three common ways of coping compare, and what each one misses.',
    published: '2026-10-31',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'The short version',
        blocks: [
          {
            type: 'table',
            head: ['Method', 'Good at', 'Where it breaks'],
            rows: [
              ['Muting groups', 'Protecting your attention from constant notifications', 'You see the listing hours late, or not at all'],
              ['Chat folders', 'Keeping deal groups apart from friends and family', 'Organizes chats, not listings; the good one still scrolls away'],
              ['A deal desk', 'Pulling the listings that fit out of the group and into one list', 'Needs a quick daily decision about what counts'],
            ],
          },
          'Muting and folder features vary by app and change over time. This comparison is about how each method fits a buyer’s or broker’s week, not about any one app’s settings.',
        ],
      },
      {
        heading: 'Why groups are different',
        blocks: [
          'Direct messages are about one relationship. Groups are a stream. In a listing group, a dozen brokers and buyers post opportunities, ask for comps, share news and occasionally argue. The signal is real: many off-market deals show up in a group before they show up anywhere else. The noise is real too.',
          'Most people are in several of these groups across more than one app. A buy-side searcher might follow two Telegram groups, a WhatsApp community for one region and a Slack channel run by a lender. The question is not whether to be in them. It is how to catch the two listings a day that fit what you buy.',
        ],
      },
      {
        heading: 'Muting groups',
        blocks: [
          'Muting is the first move for almost everyone, and it is the right one for your sanity. A group that buzzes forty times an hour will wreck any focused work.',
          'The cost is timing. A muted group becomes something you check when you remember, and in a busy group the listing from 8 AM is a long scroll up by noon. For competitive listings, a few hours can decide whether you get the first call with the broker.',
          '**Enough when:** the group is low volume, or listings in it are rarely time sensitive, and you have a fixed time each day to read it properly.',
        ],
      },
      {
        heading: 'Chat folders',
        blocks: [
          'Folders, or the equivalent in your app, group chats so the deal groups sit together and away from personal chats. Opening the “Deals” folder each morning is a solid habit, and it beats hunting through one long list.',
          'But a folder organizes chats, not listings. Inside the folder, each group is still a stream. The HVAC listing that fits your criteria sits between a question about lender appetite and a link to an article. And folders are per app, so a Telegram folder does nothing for the WhatsApp community or the Slack channel.',
          '**Enough when:** most of your groups are in one app, and you read them at least once a day.',
        ],
      },
      {
        heading: 'A deal desk',
        blocks: [
          'A deal desk changes the unit from the chat to the deal. When a listing in a group fits, it becomes a deal record: the message it came from, the broker who posted it and one next step. The group keeps streaming. The desk holds the handful of listings worth a call.',
          'In Merger, the messaging accounts you connect sit in one list, groups included where the service allows it. With your own Anthropic API key connected, Claude can flag a message that looks like a possible deal and show you where it came from. You decide whether it goes on the Deal Desk. The broker who posted it can become a Rolodex contact linked to that message, which matters because the broker who sends one good listing usually sends the next.',
          'The cost is a daily decision. A flag is a suggestion, not a verdict, and a desk full of maybes is as noisy as the group. The habit that works: review suggestions once or twice a day, approve the listings you would actually call about, dismiss the rest.',
          '**Better when:** you follow groups in more than one app, listings are time sensitive, or you need to show a partner which opportunities you are pursuing.',
        ],
      },
      {
        heading: 'Side by side',
        blocks: [
          {
            type: 'table',
            head: ['Need', 'Muting', 'Folders', 'Deal desk'],
            rows: [
              ['Protect your attention', 'Yes', 'Partly', 'Yes, groups stay in their own list'],
              ['See a fitting listing early', 'Only if you check', 'Only if you check', 'Flagged for your review'],
              ['Groups in more than one app', 'Mute each one', 'One folder per app', 'One inbox'],
              ['Keep the original listing findable', 'Scroll up', 'Scroll up', 'Attached to the deal'],
              ['Remember which broker sent it', 'In your head', 'In your head', 'Contact linked to the message'],
              ['Know the next step', 'In your head', 'In your head', 'Written on the deal'],
            ],
          },
        ],
      },
      {
        heading: 'Using them together',
        blocks: [
          'These are not either-or. Keep groups muted, so they never interrupt a call. Keep a deals folder in the app you use most, for the days you want to read the whole stream. And let the desk hold the listings you are actually pursuing.',
          'A simple test: name the last three listings from your groups that fit your criteria, who posted each one and what you did next. If you can do it in under a minute, your current setup works. If you have to go looking, the groups have outgrown it. The [commercial real estate walkthrough](/playbooks/commercial-real-estate-broker-off-market-listing-groups) shows one broker’s version of this week.',
        ],
      },
      {
        heading: 'A ten-minute morning routine for group deal flow',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Write down what fits', text: 'Three or four criteria you can check in a few seconds: sector, region, size, deal type. Pin them somewhere you will see them.' },
              { title: 'Read each group once', text: 'Muted all night, read once in the morning. Skim for listings only; skip the discussion.' },
              { title: 'Pull out the fits', text: 'Anything that matches goes into one list with the original message and the broker’s name.' },
              { title: 'Reply in the group’s app', text: 'Message the broker directly, in the app they posted on. A fast, specific reply gets the first call.' },
              { title: 'Set one next step', text: 'For each listing you pursue, a verb and a date. Drop the rest without guilt.' },
            ],
          },
          WORTH_KNOWING,
        ],
      },
    ],
  },

  // ── 2026-11-01 ───────────────────────────────────────────────────────────
  {
    slug: 'private-credit-originator-loan-requests-across-messaging-apps',
    type: T.useCase,
    audience: 'Private credit',
    title: 'How a private credit originator keeps loan requests from five messaging apps in one pipeline',
    description:
      'An illustrative walkthrough: borrower requests arrive on WhatsApp, LinkedIn, Telegram, Slack and Signal. How one workspace keeps each request, its people and its next step together.',
    dek: 'Borrowers do not fill in intake forms. They send a voice note on WhatsApp at 9 PM and a rent roll on Telegram the next morning.',
    published: '2026-11-01',
    readMinutes: 7,
    illustrative: true,
    sections: [
      {
        heading: 'The desk',
        blocks: [
          'Priya originates loans for a small private credit fund that lends against commercial real estate and to lower middle market businesses. She is the first conversation a borrower has with the fund. Her job is to find the requests worth pursuing, collect enough to size them, and hand a clean file to the credit committee.',
          'On paper there is an intake process. In practice, almost nothing arrives through it. Brokers she has known for years message her on WhatsApp. A mortgage advisor she met at a conference sends deals over LinkedIn. A borrower group she belongs to posts requests on Telegram. Her fund’s partners talk in Slack, and one repeat sponsor will only use Signal.',
          'In a normal week she sees thirty or forty requests. Most are a poor fit. Four or five are worth a call, and one or two will reach committee. The work is not reading the requests. It is making sure the good ones do not get lost among the rest.',
        ],
      },
      {
        heading: 'Where it usually breaks',
        blocks: [
          {
            type: 'list',
            items: [
              '**The request and the documents arrive in different apps.** The broker describes the loan on WhatsApp. The borrower sends the rent roll on Telegram. The appraisal comes through a LinkedIn message a week later. Nobody sends everything in one place.',
              '**Good requests sink in group chats.** A refinance that fits the fund’s box is posted in a busy Telegram group at 8 AM. By lunch it is sixty messages up, under a debate about rates.',
              '**Committee asks for a summary she has to rebuild.** When a partner asks in Slack where a deal stands, Priya scrolls four apps to rebuild a timeline she already lived through.',
              '**The broker who sent the deal is forgotten.** Six months later, when the loan closes, she cannot remember whether the intro came from the broker or the borrower’s advisor. The person who should get the thank-you, and the next deal, does not.',
            ],
          },
          'None of this is carelessness. Each app is built to hold its own conversations. A loan request that moves between five of them has no natural home.',
        ],
      },
      {
        heading: 'One inbox before one pipeline',
        blocks: [
          'In this composite, Priya starts by connecting the apps where requests actually arrive: WhatsApp, LinkedIn, Telegram, Slack and Signal. Her conversations now sit in one inbox in Merger, in the order they arrived, without her switching apps to check each one.',
          'This step changes less than people expect and more than they think. The requests are the same. What changes is that the Telegram group and the Signal thread are no longer the apps she forgets to open. Everything is read in the same place, at the same time of day.',
        ],
      },
      {
        heading: 'Flagged, then approved',
        blocks: [
          'With her own Anthropic API key connected, Claude reads her conversations and flags messages that look like a possible deal: a borrower describing a loan, a broker asking whether a request fits, a sponsor asking for terms. A flag is a suggestion. Nothing is filed until Priya reviews it.',
          'The 8 AM refinance in the Telegram group is flagged. Priya reads it, decides it fits, and approves it onto her Deal Desk. The request becomes a deal with the source conversation attached. When the borrower sends the rent roll later that day, she attaches that conversation to the same deal.',
          'Most flags she dismisses, and that is the point. The decision about what counts as a real request stays with the person who knows the fund’s box. Claude only makes sure the candidates are in front of her.',
          {
            type: 'callout',
            title: 'Why the review step matters',
            text: 'A lender’s pipeline is a list of judgments. A tool that filed every mention of a loan would bury the good requests again, just in a different place. Flag, review, approve keeps the list short and real.',
          },
        ],
      },
      {
        heading: 'People, not just threads',
        blocks: [
          'When the broker introduces the borrower on WhatsApp, Priya saves the borrower as a contact in her Rolodex, linked to the message that introduced them. The broker is already there from an earlier deal.',
          'Six months later, when the loan closes, the record shows who opened the door. Priya sends the broker a thank-you the same afternoon. In a business where most deal flow comes from a few dozen relationships, that is not a courtesy. It is the next deal.',
        ],
      },
      {
        heading: 'The term sheet stage',
        blocks: [
          'Before the borrower shares financials, the fund asks for a confidentiality agreement. Priya sends the NDA from her own DocuSign account inside Merger, with the borrower’s details coming from the Rolodex contact rather than retyped from a chat. She checks the names once and sends it herself.',
          'The signed NDA, the conversations and the next step all sit on the same deal. When a partner asks in Slack where the refinance stands, the answer is one screen, and she can reply in the Slack thread without leaving her inbox.',
        ],
      },
      {
        heading: 'What a week looks like now',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Morning: one pass through the inbox', text: 'Every app, read once. Flags reviewed, most dismissed, a few approved.' },
              { title: 'Each live request gets one next step', text: 'Ask for the rent roll. Book the sponsor call. Send the NDA. One step and a date.' },
              { title: 'Documents attached as they arrive', text: 'Whichever app they come through, they join the deal they belong to.' },
              { title: 'Friday: the committee list', text: 'Every live deal on one screen, with its conversation and its next step. No rebuilding.' },
            ],
          },
          'The [weekly deal review](/playbooks/run-a-weekly-deal-review-from-your-messages) covers the Friday routine in more detail, and [turning introductions into contact records](/playbooks/turn-introductions-into-contact-records) covers the Rolodex habit.',
        ],
      },
      {
        heading: 'What to take from this',
        blocks: [
          'Lending runs on relationships, and relationships run on whatever app the other side prefers. You will not move borrowers and brokers onto an intake form. What you can do is read every app in one place, decide quickly which requests are real, and keep each one together with the people and documents that belong to it.',
          WORTH_KNOWING,
        ],
      },
    ],
  },
  {
    slug: 'close-a-dead-deal-without-burning-the-relationship',
    type: T.guide,
    audience: 'All dealmakers',
    title: 'How to close out a dead deal without burning the relationship',
    description:
      'A practical guide for dealmakers who work from chat: how to tell a deal is over, what to send, what to keep, and why a clean close often brings the next deal.',
    dek: 'Most deals do not end with a no. They end with silence, and a pipeline full of deals nobody has the heart to close.',
    published: '2026-11-01',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'Why dead deals stay on the list',
        blocks: [
          'Look at your live deals and count the ones where nothing has happened in a month. For most people who run deals from chat, it is a meaningful share of the list.',
          'They stay for understandable reasons. Closing a deal feels like admitting defeat. The other side might come back. And in a chat app there is no moment where a deal officially ends. The conversation just stops, and the thread slides down the screen.',
          'The cost is real, though. A list full of dead deals hides the live ones. Your weekly review takes longer, your follow-ups go to people who have moved on, and when someone asks how many deals you are working, the honest answer is unclear even to you.',
        ],
      },
      {
        heading: 'How to tell a deal is over',
        blocks: [
          'A deal is not dead because it is slow. Some of the best deals take a year. Use signals, not feelings.',
          {
            type: 'list',
            items: [
              '**Two follow-ups with no reply.** One unanswered message is a busy week. Two, spaced a week or more apart, is an answer.',
              '**The reason for the deal is gone.** The seller decided to keep the business. The buyer closed on something else. The fund’s mandate changed.',
              '**You cannot write a next step.** If you sit down to write the next action and nothing makes sense, the deal is probably over. The guide on [writing a next step for every deal](/playbooks/write-a-next-step-for-every-deal) covers this test.',
              '**Terms are too far apart, and both sides said so.** Not every gap closes. When both sides have named their limit, it is fine to stop.',
            ],
          },
        ],
      },
      {
        heading: 'Send a closing message',
        blocks: [
          'The single most useful habit is to send a short message that closes the loop. It does three things: it ends the ambiguity for both sides, it leaves a good last impression, and it gives the other side an easy way to come back.',
          'Keep it short, warm and specific. Send it in the app where the conversation happened, not in a new channel.',
          {
            type: 'table',
            head: ['Situation', 'A closing message that works'],
            rows: [
              ['No reply after two follow-ups', 'I’ll take the quiet as a not-right-now. I’m closing this out on my side. If timing changes, message me here and we’ll pick it up.'],
              ['Seller decided not to sell', 'Thanks for being straight with me. If anything changes in a year or two, I’d like to be the first call.'],
              ['Terms too far apart', 'We’re too far apart on structure to make this work today. I appreciated the time. Happy to look again if the picture changes.'],
              ['Buyer went with another deal', 'Congratulations on closing. I’ll keep you in mind for anything similar.'],
            ],
          },
          'If you are not sure the deal is dead, say so in the message. “It sounds like the timing is wrong, so I’m pausing this on my side” is honest, and it invites a correction if you read the silence wrong. A surprising number of quiet deals restart with a reply to exactly this kind of message.',
          'None of these messages asks for anything. That is deliberate. A closing message that is secretly another follow-up reads as pressure, and pressure is what burns relationships.',
        ],
      },
      {
        heading: 'Keep the record, not the deal',
        blocks: [
          'Closing a deal does not mean deleting it. The conversation, the people and the reason it ended are worth keeping, because dead deals come back more often than people expect.',
          'Before you take it off the live list, write one line: why it ended and what would have to change for it to come back. “Seller not ready; revisit after next year’s numbers” is enough. When the seller messages you eighteen months later, that line and the original thread are the difference between picking up where you left off and starting over.',
          'Keep the people too. The broker who sent you the deal still sends deals. The buyer who went elsewhere will be buying again. Save them as contacts, linked to the conversation that introduced them, so the relationship outlives the deal.',
        ],
      },
      {
        heading: 'Make it part of the weekly review',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'Sort by last activity', text: 'Every live deal, oldest conversation first.' },
              { title: 'Apply the signals', text: 'Two unanswered follow-ups, reason gone, no possible next step, terms named and apart.' },
              { title: 'Send the closing message', text: 'Same day, same app, no ask.' },
              { title: 'Write the one line and move it off the live list', text: 'Why it ended, and what would bring it back.' },
            ],
          },
          'It adds about five minutes to [the 30-minute weekly deal review](/playbooks/run-a-weekly-deal-review-from-your-messages), and it makes the rest of the review faster.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'In Merger, a deal on your Deal Desk keeps its source conversations attached, so the closing message goes out in the right thread and the history stays with the deal after you move it off the live list. Contacts in your Rolodex stay linked to the message that introduced them. Claude can flag messages that look like a possible deal, including an old contact who comes back; you decide what goes on the Desk.',
          'The habit works without any tool, though. What matters is that a dead deal gets a clean ending, a one-line reason and a door left open.',
          WORTH_KNOWING,
        ],
      },
    ],
  },
  // ── 2026-11-01 (b) ───────────────────────────────────────────────────────────
  {
    slug: 'places-deal-terms-hide-in-your-chats',
    type: T.list,
    audience: 'All dealmakers',
    title: '8 places deal terms hide in your chats, and how to pull each one out',
    description:
      'Prices, dates and conditions agreed in WhatsApp, Telegram and LinkedIn messages often end up somewhere nobody can find them. Eight common hiding places and a fix for each.',
    dek: 'The number was agreed. Everyone remembers agreeing it. Nobody can find where. Here are the eight places terms usually go missing in a chat-first deal, and the small habit that brings each one back.',
    published: '2026-11-01',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'Why terms get lost in chat',
        blocks: [
          'In a deal that runs on email, the terms tend to end up in an attachment or a long thread you can search. In a deal that runs on messaging apps, they end up wherever the conversation happened to be that day. A price in a voice note. A closing date in a group chat. A condition in a reply to a reply.',
          'None of that is a problem while the deal is moving. It becomes one the moment someone asks, “What did we agree?” and you have to reconstruct it from memory across four apps. The list below is about catching terms when they are said, not hunting for them later.',
          'One rule underlies every fix: a term is not agreed until it exists in writing, in one place, next to the deal it belongs to.',
        ],
      },
      {
        heading: '1. Voice notes',
        blocks: [
          'A two-minute voice note from a seller can carry the price, the timeline and a condition, all in one breath. It is fast for them and invisible for everyone else. You cannot search a voice note, quote it or forward the relevant ten seconds.',
          '**Fix:** reply in text with the number. “Confirming: asking price stays where you said, close targeted for Q1, owner stays on for six months.” If the reply is wrong, they will correct it now, not at the letter of intent.',
        ],
      },
      {
        heading: '2. Screenshots in the camera roll',
        blocks: [
          'Someone sends a screenshot of a spreadsheet or a term summary. You save it, or it saves itself. Three weeks later it is one of four hundred images, with no name and no link to the conversation it came from.',
          '**Fix:** when an image carries terms, type the two or three numbers that matter into the deal record the same day, with the date and who sent it. The screenshot is the evidence. Your note is the part you will actually read.',
        ],
      },
      {
        heading: '3. Group chats',
        blocks: [
          'A buyer confirms an earnest money figure in a group with the broker, the seller’s advisor and two people nobody can place. By lunch the message is sixty replies up, under a debate about rates.',
          '**Fix:** move the agreement, not the conversation. Reply directly to the person in the same app: “Just to confirm what you said in the group.” Now the term lives in a one-to-one thread you can find, and the group stays a group.',
        ],
      },
      {
        heading: '4. Edited and deleted messages',
        blocks: [
          'Many messaging apps let people edit or delete messages, and how visible that is varies by app. A number that was there on Tuesday can look different on Thursday, with nothing more than a small “edited” label, if that.',
          '**Fix:** treat a message as a draft and your confirmation as the record. When a term matters, restate it in your own message. If something later changes, ask about it directly rather than relying on what the thread shows today.',
        ],
      },
      {
        heading: '5. A reply to a reply',
        blocks: [
          'Quoted replies are useful until they nest. “Yes to that” only means something if you can still see what “that” was, and in a long thread the quoted message may be days up and two topics ago.',
          '**Fix:** answer terms with full sentences. “Yes to the six-month transition” costs five extra words and survives being read out of context, which is how every term is eventually read.',
        ],
      },
      {
        heading: '6. The other app',
        blocks: [
          'The price was set on WhatsApp. The closing date came up on LinkedIn. The condition about the lease arrived on Signal, because that is where the seller’s partner lives. Each app holds a third of the deal, and none of them knows about the others.',
          '**Fix:** keep one deal record that every app feeds into. It can be a document, a spreadsheet row or a deal workspace. What matters is that you write each term into the same place, with the app and date it came from.',
        ],
      },
      {
        heading: '7. Your own head',
        blocks: [
          'Some terms are only ever said on a call. “We can live with a small holdback.” Nobody writes it down, and in a month both sides remember a slightly different number.',
          '**Fix:** after any call where a term moved, send a short message in the app where the deal lives: “Good call. Noting what we discussed: holdback is on the table, size to be agreed.” It turns a memory into a record both sides have seen.',
        ],
      },
      {
        heading: '8. A message you meant to answer later',
        blocks: [
          'The buyer asks a direct question about terms while you are between meetings. You read it, plan to answer properly, and then forty other messages arrive. The question is unanswered, and the term it was about is undecided.',
          '**Fix:** when you read a term question and cannot answer now, give it a next step right away, even a rough one: “Answer the holdback question by 10 tomorrow.” The guide to [writing a next step for every deal](/playbooks/write-a-next-step-for-every-deal) covers the habit.',
        ],
      },
      {
        heading: 'A five-minute end-of-day check',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: 'List the deals that moved today', text: 'Any deal where a price, date or condition came up, in any app.' },
              { title: 'Find the sentence', text: 'For each one, find the message where the term was said. If it was a voice note or a call, there is no sentence yet.' },
              { title: 'Write the confirmation', text: 'One short message, in the app the deal lives in, that restates the term in full.' },
              { title: 'Copy it to the deal record', text: 'Same words, with the date and the person who agreed it.' },
            ],
          },
          'It sounds like admin. It is cheaper than the call where both sides discover they agreed different things.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'In Merger, the messaging accounts you connect sit in one inbox, so the WhatsApp price, the LinkedIn date and the Signal condition are read in the same place. A deal on your Deal Desk keeps its source conversations attached, so the confirmation you sent is next to the deal it belongs to. With your own Anthropic API key, Claude can flag messages that look like a possible deal; you decide what goes on the Desk.',
          'The habit matters more than the tool, though. Terms that are restated in writing, in one place, survive the deal. Terms that live in voice notes and memory rarely do.',
          WORTH_KNOWING,
        ],
      },
    ],
  },
  {
    slug: 'reply-in-their-app-vs-move-everyone-to-one-channel',
    type: T.comparison,
    audience: 'All dealmakers',
    title: 'Reply in their app or move everyone to one channel? How to handle counterparties on different messaging apps',
    description:
      'Buyers on WhatsApp, sellers on Telegram, advisors on LinkedIn. Comparing three ways to handle it: move everyone to one channel, reply in each app, or one inbox for all of them.',
    dek: 'Every dealmaker has tried asking a counterparty to switch apps. Sometimes it works. Often it costs a little momentum each time. Here is how the three common approaches compare.',
    published: '2026-11-01',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'The short version',
        blocks: [
          {
            type: 'table',
            head: ['Approach', 'Good at', 'Where it breaks'],
            rows: [
              ['Move everyone to one channel', 'One searchable place for the whole deal', 'Counterparties reply slower, or keep using their app anyway'],
              ['Reply in each app', 'Fast replies, no friction for the other side', 'The deal is split across apps and you carry the map in your head'],
              ['One inbox for every app', 'Replies stay in their app, and you read everything in one place', 'You still need a habit for deciding what is a deal'],
            ],
          },
        ],
      },
      {
        heading: 'Why counterparties pick the app',
        blocks: [
          'People choose a messaging app for reasons that have nothing to do with your deal. A seller uses WhatsApp because that is where their family is. A secondaries buyer lives on Telegram because their whole desk does. A banker answers on LinkedIn because it is open all day. A founder’s co-investor insists on Signal.',
          'Each of those choices is reasonable on its own. Together they mean that a single deal with four people can involve four apps. The question is who carries the cost of that: the counterparties, or you.',
        ],
      },
      {
        heading: 'Option 1: move everyone to one channel',
        blocks: [
          'The traditional answer is to pick a channel, often the one you prefer, and ask everyone to move there. “Can we take this to a group?” or “Let’s keep everything in one thread.”',
          'The benefit is real. One channel is one place to search, one history to forward to a partner and one record of who said what. For long deals with many parties, a dedicated group can work well once everyone is in it.',
          'The cost shows up in small ways. Each switch asks the other side to do something for your convenience. Some will, and then answer a day slower because the new channel is not where they live. Others will agree and keep messaging you in their app anyway. Early in a deal, when interest is fragile, that friction can be the difference between a fast reply and none.',
          '**Works when:** the deal is far enough along that every party has a reason to make the effort, and someone is clearly running the process.',
        ],
      },
      {
        heading: 'Option 2: reply in each app',
        blocks: [
          'The opposite approach is to meet everyone where they are. The seller gets WhatsApp replies, the buyer gets Telegram replies and the banker gets LinkedIn replies. Nobody is asked to switch.',
          'Counterparties like this. Replies are fast, the tone stays natural and nobody feels managed. For relationship-driven deal flow, this is usually the better instinct.',
          'The cost moves to you. The deal now lives in four apps and only you know how the pieces fit. A question on Signal sits unread because you checked WhatsApp twice and Signal once. When a partner asks where things stand, you rebuild the timeline by scrolling. The [seven ways deals die in messaging apps](/playbooks/seven-ways-deals-die-in-messaging-apps) are mostly versions of this problem.',
          '**Works when:** you have only a few live deals, each with one or two people, and you check every app at fixed times.',
        ],
      },
      {
        heading: 'Option 3: one inbox for every app',
        blocks: [
          'The third approach keeps the counterparty’s choice and fixes your side of it. Every app you use for deals feeds one inbox. You still reply in the app they chose, but you read everything in one place and in the order it arrived.',
          'In Merger, the messaging accounts you connect sit in that one inbox, and you reply from it in each person’s app. With your own Anthropic API key connected, Claude can flag messages that look like a possible deal. You decide what goes on the Deal Desk, and an approved deal keeps its conversations attached, whichever apps they came from.',
          'The cost is a habit. One inbox means more messages in one list, and a deal desk full of maybes is as noisy as four apps. The routine that works: review flags once or twice a day, approve what you would actually act on, dismiss the rest.',
          '**Works when:** your deals regularly involve people on different apps, or you are tired of being the only place the full picture exists.',
        ],
      },
      {
        heading: 'Side by side',
        blocks: [
          {
            type: 'table',
            head: ['Need', 'One channel', 'Reply in each app', 'One inbox'],
            rows: [
              ['Fast replies from the other side', 'Slower after the switch', 'Yes', 'Yes'],
              ['No friction for counterparties', 'They have to move', 'Yes', 'Yes'],
              ['One place to read the deal', 'Yes, once everyone moved', 'No', 'Yes'],
              ['Answer a partner’s status question', 'Search one thread', 'Scroll several apps', 'Open the deal'],
              ['Catch the question in the app you check least', 'Not an issue after the move', 'Easy to miss', 'In the same list'],
            ],
          },
        ],
      },
      {
        heading: 'A practical rule',
        blocks: [
          'Do not ask anyone to switch apps until the deal gives them a reason to. Early on, reply where they wrote. Once there is a signed NDA and several parties need the same information, a shared group or a data room can make sense, and by then nobody minds the extra step.',
          'Whatever you choose, keep one record of the deal outside any single app. A term agreed on WhatsApp and a date set on LinkedIn belong on the same page. The list of [places deal terms hide in your chats](/playbooks/places-deal-terms-hide-in-your-chats) covers how to pull them out.',
          WORTH_KNOWING,
        ],
      },
    ],
  },
  // ── 2026-11-14 ───────────────────────────────────────────────────────────
  {
    slug: 'self-storage-investor-buying-facilities-from-owners-across-messaging-apps',
    type: T.useCase,
    audience: 'Real estate investors',
    title: 'How a self-storage investor buys facilities from owners who answer on four different messaging apps',
    description:
      'An illustrative walkthrough: a self-storage buyer works owner leads from WhatsApp, LinkedIn, Messenger and a Telegram broker group, and keeps each facility, owner and next step in one place.',
    dek: 'The owners who sell small storage facilities rarely live on email. One answers on WhatsApp, one on Facebook Messenger, one only through his son on LinkedIn. A walkthrough of keeping four conversations from becoming four lost deals.',
    published: '2026-11-14',
    readMinutes: 7,
    illustrative: true,
    sections: [
      {
        heading: 'The buy box',
        blocks: [
          'Marcus buys small self-storage facilities with two partners. Their buy box is narrow: 200 to 500 units, older owners, secondary towns within a day’s drive, and room to add climate-controlled units or raise rents that have not moved in years.',
          'Facilities like that almost never reach a listing site. They come from owners who have run the place for twenty years, from local brokers who know them, and from a Telegram group where a few dozen storage investors swap leads. Marcus’s pipeline is a mix of cold outreach, introductions and group posts.',
          'At any time he has around fifteen owner conversations going. On a normal week three of them move. The rest are owners who said “not yet”, owners who stopped replying, and owners whose sons or daughters are now the ones answering.',
        ],
      },
      {
        heading: 'Four owners, four apps',
        blocks: [
          'Here is one ordinary week, with invented names.',
          {
            type: 'list',
            items: [
              '**Glenn, WhatsApp.** Owns a 340-unit facility two hours north. Marcus met him at a regional conference. Glenn sends voice notes and the occasional photo of the office. On Tuesday he writes: “Thinking about it more seriously after the holidays.”',
              '**Rita, Facebook Messenger.** Found through a local group. Rita answers fast, in short lines. She asks whether Marcus would keep her manager on, which is the real question behind any sale she would consider.',
              '**Paul, LinkedIn.** Paul’s father owns the facility; Paul handles the business side. He sends a rough rent roll as an attachment and asks for a call “sometime next week”.',
              '**A Telegram post.** A broker in the investor group posts a 260-unit facility with a gravel lot and expansion land. Two other investors reply in the thread within an hour.',
            ],
          },
          'None of these is an offer yet. Each is a possible deal, and each has a different next step: a date to check back with Glenn, an answer on the manager for Rita, a call with Paul, and a private message to the broker before the Telegram post goes cold.',
        ],
      },
      {
        heading: 'Where it usually breaks',
        blocks: [
          {
            type: 'list',
            items: [
              '**“After the holidays” has no date.** Glenn’s message is the warmest of the week and the easiest to lose. By February it is forty voice notes up.',
              '**The real question goes unanswered.** Rita asked about her manager. Marcus meant to check with his partners and reply. Messenger is the app he opens least.',
              '**The rent roll lives in a LinkedIn attachment.** When a partner asks what the facility collects, Marcus scrolls LinkedIn to find it.',
              '**The group lead is first come, first served.** By the time Marcus messages the broker privately, the broker has already sent the package to the two investors who replied in the thread.',
              '**The partners see none of it.** His partners ask for a status update on Friday. Marcus rebuilds the week from four apps.',
            ],
          },
          'Nothing here is unusual. Small-facility owners pick the app they already use with their family, and the buyer carries the cost of keeping the picture together.',
        ],
      },
      {
        heading: 'The same week, in one workspace',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'Every owner chat in one list',
                text: 'Marcus connects the WhatsApp, Messenger, LinkedIn and Telegram accounts he already uses. Glenn, Rita, Paul and the investor group sit in one inbox. He replies from Merger, and each reply goes out in the app the owner chose.',
              },
              {
                title: 'Possible deals flagged for review',
                text: 'With his own Anthropic API key connected, Claude flags Glenn’s “more seriously after the holidays”, Paul’s rent roll and the Telegram post as possible deals. Marcus reads each conversation and decides. He approves all three, and passes on a fourth flag from an owner who was only asking about a referral.',
              },
              {
                title: 'One deal per facility, conversations attached',
                text: 'Each approved facility goes on the Deal Desk with its conversation attached. The rent roll Paul sent sits with Paul’s facility. Glenn’s voice notes sit with Glenn’s.',
              },
              {
                title: 'A next step with a date',
                text: 'For Glenn: “Check in January 8, ask about timing and whether his daughter is involved.” For Rita: “Answer the manager question by Thursday.” For Paul: “Offer two call times.” For the group lead: “Message the broker directly today.”',
              },
              {
                title: 'Owners saved as contacts',
                text: 'Paul is saved to the Rolodex with a note that his father is the owner, linked to the message where Paul introduced himself. When a buyer later asks who decides, the answer is one click away.',
              },
            ],
          },
        ],
      },
      {
        heading: 'What changed for Rita',
        blocks: [
          'The manager question was the one most likely to slip, because it needed a conversation with the partners first. On the Deal Desk it had a next step with a date, so it came up on Thursday instead of three weeks later.',
          'Marcus answered on Messenger in two lines: the partners would keep the manager for at least a year, and they would want to meet her before making an offer. Rita replied within the hour and asked when they could visit. A reply like that rarely comes from a question answered late.',
          'None of this needed new software habits from Rita. She stayed on Messenger the whole time.',
        ],
      },
      {
        heading: 'What to copy, with or without software',
        blocks: [
          {
            type: 'list',
            items: [
              '**Give every “not yet” a date.** An owner who says “after the holidays” has told you when to ask again. Write the date down the same day.',
              '**Answer the question behind the question.** Owners of small facilities usually care about their staff, their customers and their name in town as much as the price. Answer that first.',
              '**Keep documents with the deal, not the app.** A rent roll in a LinkedIn attachment is hard to find when a partner asks for it. Note where each document lives, or keep it with the deal.',
              '**Move group leads to a private message fast.** A post in a group is seen by everyone in the group. Reply to the broker directly, the same hour if you can.',
              '**Write the Friday update from one list.** If the update takes more than ten minutes to write, the pipeline is in too many places.',
            ],
          },
          'The guide to [writing a next step for every deal](/playbooks/write-a-next-step-for-every-deal) covers the date habit in more detail, and [turning introductions into contact records](/playbooks/turn-introductions-into-contact-records) covers the Rolodex side.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'In Merger, the messaging accounts you connect sit in one inbox, and you reply in each owner’s app. With your own Anthropic API key, Claude can flag messages that look like a possible deal; nothing goes on the Deal Desk until you approve it. Approved deals keep their conversations attached, contacts live in the Rolodex linked to the message they came from, and confidentiality agreements can go out from your own DocuSign account.',
          WORTH_KNOWING,
        ],
      },
    ],
  },
  {
    slug: 'ask-for-an-introduction-someone-can-forward-in-one-message',
    type: T.guide,
    audience: 'All dealmakers',
    title: 'How to ask for an introduction that someone can forward in one message',
    description:
      'Most intro requests stall because they ask the introducer to write your pitch. Here is the three-line blurb to send instead, with examples, an easy out, and what to do when the intro lands.',
    dek: '“Could you introduce me to Dan?” asks your contact to explain who you are, why Dan should care and what you want. Most people mean to. Then the week happens. Write the part they forward.',
    published: '2026-11-14',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'Why intro requests stall',
        blocks: [
          'An introduction is a favor, and the size of the favor decides whether it happens this week. When you ask “Could you introduce me to Dan?”, you are asking your contact to do three things: remember what you do, work out why Dan would care, and write a message Dan will answer.',
          'That is ten minutes of thought for someone who owes you nothing. They agree, they mean it, and the request sinks under the rest of their messages. Two weeks later you are deciding whether a follow-up would be rude.',
          'The fix is to do the writing yourself. Send a short blurb your contact can forward as it is, in whatever app they use with Dan. Now the favor is copy, paste and send.',
        ],
      },
      {
        heading: 'The three-line blurb',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'Who you are, in one line',
                text: 'Write it in the third person so it reads naturally when forwarded. “Maya Ruiz is a search funder buying one services business in the Southeast.” Not your whole background. One line Dan can place.',
              },
              {
                title: 'Why this person',
                text: 'The specific reason you want Dan and not anyone else. “Dan sold a company like the ones she looks at.” If you cannot write this line, you are not ready to ask for the intro.',
              },
              {
                title: 'What you would ask',
                text: 'A small, clear ask with a limit. “Twenty minutes on how his handover went.” A small ask is easy to say yes to, and a clear one tells Dan what the call is for.',
              },
            ],
          },
          'Then add one sentence that makes saying no easy: “No pressure if the timing is wrong.” People forward more readily when they know the other side can decline without awkwardness.',
        ],
      },
      {
        heading: 'What it looks like',
        blocks: [
          'Two messages to your contact, in the app you already talk in. First the request, then the blurb on its own so it can be forwarded cleanly:',
          {
            type: 'callout',
            title: 'Message 1',
            text: 'Could you introduce me to Dan? Here is a short note you can forward as it is. Completely fine if now is not a good time.',
          },
          {
            type: 'callout',
            title: 'Message 2 (the blurb)',
            text: 'Maya Ruiz is a search funder buying one services business in the Southeast. Dan sold a company like the ones she looks at, and she would value twenty minutes on how his handover went. No pressure if the timing is wrong.',
          },
          'Sending the blurb as its own message matters. A forward of message 2 carries no context Dan does not need, and your contact does not have to edit anything.',
        ],
      },
      {
        heading: 'Adjust it for the deal',
        blocks: [
          {
            type: 'table',
            head: ['You are', 'Who you want', 'The “why this person” line'],
            rows: [
              ['Business broker', 'A buyer who closed in the sector last year', 'He bought a business like the one you are selling and knows what lenders asked for.'],
              ['Real estate investor', 'A local owner with older properties', 'She has owned in the submarket for twenty years and knows which owners are thinking about selling.'],
              ['Secondaries broker', 'An early employee at a named company', 'He has been through a transfer at the company and knows how the approval process works.'],
              ['Fund manager', 'A family office in a new region', 'They have backed two managers with a similar strategy.'],
            ],
          },
          'The pattern holds across deals: the reason is about them, not about you, and it is specific enough that they would recognize it as true.',
        ],
      },
      {
        heading: 'Mistakes that make people hesitate',
        blocks: [
          {
            type: 'list',
            items: [
              '**A pitch deck as the blurb.** Attachments do not forward well in chat, and nobody reads a deck from someone they have not met. Keep it to three lines.',
              '**Asking for “a quick call” with no topic.** Dan cannot judge a call he knows nothing about. Name the topic and the time.',
              '**Asking for five intros at once.** Each one is a favor. Ask for the one that matters, then ask again later.',
              '**Writing in the first person.** “I am a search funder…” reads strangely when your contact forwards it. Third person forwards cleanly.',
              '**Following up after two days.** Give it a week. Then one line: “Did you get a chance to send that? Happy to rewrite it if it is not quite right.”',
            ],
          },
        ],
      },
      {
        heading: 'When the intro lands',
        blocks: [
          'The intro is the start, not the finish. Three things to do the same day:',
          {
            type: 'steps',
            items: [
              { title: 'Reply to Dan', text: 'Thank him for being open to it, restate the twenty-minute ask and offer two specific times. Do it in the app the intro arrived in.' },
              { title: 'Thank the introducer', text: 'One line back to your contact: the intro landed, and you will let them know how it goes. Then actually let them know.' },
              { title: 'Save the contact with its source', text: 'Record Dan as a contact, with who introduced him and a link to the message. Six months from now, “who connected us?” should take one look, not a scroll.' },
            ],
          },
          'The guide to [turning introductions into contact records](/playbooks/turn-introductions-into-contact-records) covers that last step in detail.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'Intros arrive in whatever app the introducer uses: a WhatsApp forward, a LinkedIn group message, a Telegram add. In Merger, the messaging accounts you connect sit in one inbox, so the intro does not depend on which app you check most. You can save the new contact to the Rolodex linked to the message it came from, and if it turns into a deal, it goes on the Deal Desk with the conversation attached once you approve it.',
          'The blurb itself needs no software. Three lines, written so someone else can send them, is the whole habit.',
          WORTH_KNOWING,
        ],
      },
    ],
  },
  // ── 2026-11-15 ───────────────────────────────────────────────────────────
  {
    slug: 'chat-replies-that-look-like-agreement-and-are-not',
    type: T.list,
    audience: 'All dealmakers',
    title: '7 chat replies that look like agreement and aren’t, and the one line that settles each',
    description:
      'A thumbs up, an “ok”, a “sounds good, let me check”. Seven replies in deal chats that feel like a yes, what each one usually means, and the one-line follow-up that gets a real answer.',
    dek: 'You send terms. The reply comes back in two seconds and it feels like a yes. Often it is not one yet. Here are the seven replies that fool dealmakers most, and the short message that turns each into a clear answer.',
    published: '2026-11-15',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'Why chat makes this worse',
        blocks: [
          'In a meeting, agreement comes with a face, a pause and usually a handshake. In email, it comes in sentences you can quote. In messaging apps, it often comes as a reaction, a single word or a voice note recorded while walking to the car.',
          'Fast replies are good for deals. The problem is what we read into them. A tired seller taps a thumbs up to say “seen it, will look later”. A buyer writes “ok” to mean “ok, I understand your position”. The person who sent the terms reads both as acceptance, and the gap only shows up at the letter of intent.',
          'The fix is not to slow anyone down. It is one short follow-up, sent the same day, that asks for the sentence instead of the signal.',
        ],
      },
      {
        heading: '1. The reaction',
        blocks: [
          'You send the price and a closing date. He reacts with a thumbs up. It is the most common false yes in deal chat, because it is the fastest thing anyone can send.',
          'A reaction tells you he read the message. It might mean he likes it. It might mean “noted”. It almost never means he has checked it with whoever else signs.',
          '**Send:** “Good to send the LOI on those terms?” A yes to that is a sentence you can point to later.',
        ],
      },
      {
        heading: '2. The one-word “ok”',
        blocks: [
          'Your message had three things in it: a number, a date and a request for a call. The reply is “ok”. Ok to which one?',
          'One-word replies usually answer the part of the message the reader cared about. That may not be the part you care about.',
          '**Send:** pick the one that matters and ask about it alone. “Just to be sure: ok on the March 31 close?”',
        ],
      },
      {
        heading: '3. “Sounds good, let me run it by my partner”',
        blocks: [
          'It reads warm. It is a not-yet. Someone else has a vote, and you do not know when they will use it or what they think.',
          'Treat it as an open item with a date, not as progress. The deal has not moved until the partner has seen it.',
          '**Send:** “Makes sense. When do you two usually meet? I’ll check in the day after.” Then put that date on the deal.',
        ],
      },
      {
        heading: '4. The heart or thumbs up on a meeting time',
        blocks: [
          'You propose “Tuesday at 10?” and get a heart. Most of the time it holds. When it does not, you find out at 10:05 on Tuesday.',
          'Reactions on times are easy to forget because nobody typed anything. There is no calendar invite and nothing to search for.',
          '**Send:** the day before, one line: “Still on for 10 tomorrow?” If it is a first meeting, send a calendar invite too.',
        ],
      },
      {
        heading: '5. “Should be fine”',
        blocks: [
          'You ask whether the landlord will consent to the lease transfer, or whether the books will be ready by Friday. The answer is “should be fine”.',
          'That is an opinion about the future, not a commitment. It is often sincere and often wrong, because the person answering does not control the outcome.',
          '**Send:** “Great. Who confirms it, and by when?” Now you know whose answer you are actually waiting for.',
        ],
      },
      {
        heading: '6. Silence after “seen”',
        blocks: [
          'The message shows as read. No reply. Some people take that as quiet acceptance: he saw the terms and did not object.',
          'In practice, silence after a read usually means he did not have an answer yet, did not like the answer he had, or read it on his phone between two other things and forgot. None of those is agreement.',
          '**Send:** after a reasonable gap, one line with a question only he can answer. The list of [follow-up messages that restart a quiet deal](/playbooks/follow-up-messages-that-restart-a-quiet-deal) has examples that do not sound like chasing.',
        ],
      },
      {
        heading: '7. The voice note that says yes and something else',
        blocks: [
          'A two-minute voice note: “Yeah, yeah, the number works, as long as we sort out the working capital piece, but yeah, let’s do it.” You heard “let’s do it”. The condition was in the middle.',
          'Voice notes are where conditions go to hide. They are hard to search and hard to quote, and the person who sent one rarely remembers exactly what they said.',
          '**Send:** reply in text with the number and the condition in the same sentence. “Confirming: the number works, subject to agreeing working capital. Right?” The guide to [places deal terms hide in your chats](/playbooks/places-deal-terms-hide-in-your-chats) covers voice notes and six other hiding places.',
        ],
      },
      {
        heading: 'The pattern behind all seven',
        blocks: [
          'Every false yes above has the same shape. The other side sent a signal, and you filled in the meaning you hoped for. The follow-up in each case does the same thing: it asks for a sentence that contains the term itself.',
          {
            type: 'table',
            head: ['Reply', 'What it usually means', 'Ask for'],
            rows: [
              ['Thumbs up', 'Read it', 'A yes to sending the LOI on those terms'],
              ['“ok”', 'Agreed with one part', 'A yes on the specific term'],
              ['“Let me run it by my partner”', 'Someone else decides', 'The date they meet'],
              ['Heart on a time', 'Probably coming', 'A confirm the day before'],
              ['“Should be fine”', 'Hopes so', 'Who confirms it, and by when'],
              ['Read, no reply', 'No answer yet', 'One question only he can answer'],
              ['Voice note yes', 'Yes, with a condition', 'The number and condition in text'],
            ],
          },
          'None of these follow-ups is pushy. They are short, specific and easy to answer, which is why they work. Most people are glad to be asked, because it saves them a harder conversation later.',
        ],
      },
      {
        heading: 'Keep the answer next to the deal',
        blocks: [
          'Once you get the sentence, it is worth keeping where you will find it. The clear “yes, March 31 works” is often in a different app from the terms it answers: terms sent on WhatsApp, confirmation on LinkedIn, the partner’s view in a Signal group.',
          'In Merger, the messaging accounts you connect sit in one inbox. With your own Anthropic API key, Claude can flag a message that looks like a possible deal, and you decide whether it goes on the Deal Desk. An approved deal keeps its conversations attached, so the sentence that settled a term is one click from the deal it belongs to. Claude reads words; it does not know whether a thumbs up meant yes. That judgment stays with you, as the guide to [AI deal triage without giving up judgment](/playbooks/ai-deal-triage-without-giving-up-judgment) explains.',
          'The habit itself needs no software. When a reply feels like a yes, ask for the sentence.',
          WORTH_KNOWING,
        ],
      },
    ],
  },
  {
    slug: 'deal-numbers-in-chat-shorthand-vs-written-out-vs-term-summary',
    type: T.comparison,
    audience: 'All dealmakers',
    title: 'Shorthand, written out, or a term summary? Three ways to send deal numbers in chat',
    description:
      '“We could do 3.5” can mean millions, a multiple or a percent. Comparing three ways to send deal numbers in messaging apps: shorthand, the full figure in words, and a short term summary.',
    dek: 'Chat strips the units off numbers. Everyone fills them back in with what they expected to see. Here is how the three common ways of sending a number compare, and when each one is the right call.',
    published: '2026-11-15',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'The short version',
        blocks: [
          {
            type: 'table',
            head: ['Approach', 'Good at', 'Where it breaks'],
            rows: [
              ['Shorthand (“3.5”, “4x”, “70/30”)', 'Speed, early conversations where both sides share context', 'Units and conditions go missing; forwards lose meaning'],
              ['Written out in one sentence', 'One number that matters, with its condition attached', 'Gets long if there are several terms'],
              ['A short term summary', 'Several terms at once, before an LOI', 'Feels formal too early; can stall a casual conversation'],
            ],
          },
        ],
      },
      {
        heading: 'Why numbers go wrong in chat',
        blocks: [
          'A buyer writes, “We could do 3.5 if the owner stays on.” The broker reads three and a half million. The buyer meant a 3.5 times multiple of earnings, which he assumed was obvious from a call last week. The seller’s accountant, reading a forward, wonders if it is 3.5 percent of something.',
          'None of them is careless. Messaging apps reward short messages, and short messages drop the parts that seem obvious to the writer. The units, the basis (revenue or earnings, this year or last), and the condition all live in someone’s head.',
          'This matters more in chat than in email for one reason: chat messages get forwarded alone. The person reading your number may never see the thread above it.',
        ],
      },
      {
        heading: 'Option 1: shorthand',
        blocks: [
          'Shorthand is how most deal numbers start. “3.5”, “4x”, “70/30 on the earn-out”, “mid-sevens”. Between two people who have been talking all week, it is fast and usually understood.',
          'The risk grows with every person added to the conversation and every day that passes. A week later, even the sender may not remember whether “4x” was on this year’s earnings or a forecast.',
          '**Works when:** it is early, two people share the context, and nobody is going to act on the number yet.',
        ],
      },
      {
        heading: 'Option 2: written out in one sentence',
        blocks: [
          'The second approach is to write the number in full once, with its unit and its condition, and ask for a confirm. “To confirm: three and a half million, with the owner staying six months?”',
          'Three rules make this work. Write the unit in words, not just a symbol. Put the condition in the same sentence as the number, so nobody can quote half of it. End with a question, so the other side has to say yes or correct you.',
          'It costs one message. It saves the conversation at the letter of intent where both sides discover they agreed to different things.',
          '**Works when:** one number has started to matter, such as a price, a multiple, a split or a deposit, and someone is about to act on it.',
        ],
      },
      {
        heading: 'Option 3: a short term summary',
        blocks: [
          'Once there are several numbers in play, a single sentence stops being enough. A short summary, five to eight lines sent as one message, lists each term with its basis and condition.',
          {
            type: 'list',
            items: [
              '**Price:** three and a half million, cash at close.',
              '**Basis:** about 3.5 times last year’s earnings, before owner add-backs are agreed.',
              '**Owner transition:** six months, paid at the current salary.',
              '**Condition:** landlord consents to the lease transfer.',
              '**Next step:** LOI draft by Friday.',
            ],
          },
          'A summary like this is not a term sheet and should say so. Its job is to make sure everyone is looking at the same numbers before lawyers get involved.',
          'The risk is tone. Sent too early, a structured summary can feel like pressure in a conversation that is still friendly and loose. Wait until the other side is discussing more than one term.',
          '**Works when:** two or more terms are being discussed, more than two people are involved, or a draft LOI is close.',
        ],
      },
      {
        heading: 'Side by side',
        blocks: [
          {
            type: 'table',
            head: ['Need', 'Shorthand', 'Written out', 'Term summary'],
            rows: [
              ['Speed early on', 'Best', 'Fine', 'Slow'],
              ['Survives being forwarded', 'Rarely', 'Yes', 'Yes'],
              ['Keeps the condition attached', 'No', 'Yes', 'Yes'],
              ['Handles several terms', 'No', 'Gets long', 'Yes'],
              ['Feels casual', 'Yes', 'Yes', 'Can feel formal'],
              ['Gets an explicit confirm', 'Rarely', 'If you ask', 'If you ask'],
            ],
          },
        ],
      },
      {
        heading: 'A practical rule',
        blocks: [
          'Use shorthand freely while you are exploring. The moment a number moves the deal, write it out once in full and ask for a yes. When a second term joins it, switch to a short summary.',
          'And whichever you use, keep the confirmed version somewhere other than the bottom of a chat. The guide to [writing a next step for every deal](/playbooks/write-a-next-step-for-every-deal) pairs well with this: a confirmed number and a dated next step are most of what a deal record needs.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'Numbers rarely arrive in one app. The price comes on WhatsApp, the multiple on a LinkedIn message, the condition in a Telegram group. In Merger, the messaging accounts you connect sit in one inbox, and you reply in each person’s own app. With your own Anthropic API key, Claude can flag messages that look like a possible deal. You review each flag and decide what goes on the Deal Desk, where an approved deal keeps its conversations attached.',
          'That means the message where someone confirmed “three and a half million, with six months of transition” stays next to the deal it belongs to. The habit of writing it out in full is still yours.',
          WORTH_KNOWING,
        ],
      },
    ],
  },
  // ── 2026-11-16 ───────────────────────────────────────────────────────────
  {
    slug: 'insurance-agency-acquirer-owner-conversations-across-messaging-apps',
    type: T.useCase,
    audience: 'Independent agency acquirers',
    title: 'How an insurance agency acquirer keeps retiring owners, producers and a lender in step across messaging apps',
    description:
      'An illustrative walkthrough: a buyer of small independent insurance agencies works owners on LinkedIn and WhatsApp, a lender in Slack and a broker group on Telegram, with one next step per agency.',
    dek: 'Small insurance agencies change hands when an owner is ready to stop, and owners rarely announce it by email. A walkthrough of one buyer, four agencies and the messages that decide which ones close.',
    published: '2026-11-16',
    readMinutes: 7,
    illustrative: true,
    sections: [
      {
        heading: 'The buyer',
        blocks: [
          'Elena buys small independent insurance agencies with a group of investors behind her. Her targets are agencies with one owner close to retirement, a book of personal and small commercial lines, a few long-serving staff and no plan for who takes over.',
          'Those agencies are rarely listed. Elena hears about them from carrier contacts, from a Telegram group where a few dozen agency buyers and brokers share leads, from her own LinkedIn outreach, and from owners who already know someone she bought from.',
          'At any time she has ten or twelve owner conversations going. Most are slow on purpose. An owner who has run an agency for thirty years does not decide in a week, and the buyer who stays patient and organized is usually the one still talking to him when he does.',
        ],
      },
      {
        heading: 'Four agencies, five apps',
        blocks: [
          'Here is one ordinary week, with invented names.',
          {
            type: 'list',
            items: [
              '**Frank, LinkedIn.** Owns a two-office agency. Elena wrote to him in the spring; he answered “not yet”. On Monday he writes back: “My producer wants to talk about staying on. Can we find a time?”',
              '**Denise, WhatsApp.** Runs a one-office agency with her husband. They send voice notes from the office and photos of their renewal reports. Denise asks whether Elena would keep their two customer service reps.',
              '**A Telegram post.** A broker in the buyers’ group posts an agency with a strong commercial book and an owner who wants to close before year end. Three buyers ask for details in the thread within the hour.',
              '**Gary, WhatsApp, through his daughter.** Gary owns the agency; his daughter Lauren handles the business side and is added to the chat on Wednesday. She has not seen any of the earlier messages.',
            ],
          },
          'Behind all four sits the lender, who works in a shared Slack channel and asks on Thursday which agencies are close enough to need a term sheet this quarter.',
        ],
      },
      {
        heading: 'Where it usually breaks',
        blocks: [
          {
            type: 'list',
            items: [
              '**The producer question is the real deal.** Frank’s message is about his top producer, not about price. If Elena treats it as small talk, Frank’s agency stalls on the one person who can walk out with the book.',
              '**The staff question goes unanswered.** Denise asked about her reps. Elena needs to check with her investors first. WhatsApp moves on and the question sinks under the next voice note.',
              '**The group lead is first come, first served.** By the time Elena messages the broker privately, he has already sent the package to the buyers who replied in the thread.',
              '**The new person starts from zero.** Lauren joined Gary’s chat late. Whatever she believes the deal is will come from the first summary she gets, from Elena or from someone else.',
              '**The lender gets a reconstruction.** Answering Thursday’s Slack question means scrolling LinkedIn, two WhatsApp chats and Telegram to rebuild where each agency stands.',
            ],
          },
          'None of this is unusual. Agency owners use the app they already use with their family and staff, and the buyer carries the cost of keeping the picture together.',
        ],
      },
      {
        heading: 'The same week, in one workspace',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'Every conversation in one list',
                text: 'Elena connects the LinkedIn, WhatsApp, Telegram and Slack accounts she already uses. Frank, Denise, Gary and Lauren, the buyers’ group and the lender channel sit in one inbox. Each reply goes out in the app the other person chose.',
              },
              {
                title: 'Possible deals flagged for review',
                text: 'With her own Anthropic API key connected, Claude flags Frank’s message, Denise’s staff question and the Telegram post as possible deals. Elena reads each conversation before deciding. She approves all three and passes on a fourth flag, a carrier contact asking for a referral.',
              },
              {
                title: 'One deal per agency, conversations attached',
                text: 'Each approved agency goes on the Deal Desk with its conversation attached. Denise’s renewal photos stay with Denise’s agency. Frank’s spring “not yet” and Monday’s message sit in the same thread.',
              },
              {
                title: 'A next step with a date',
                text: 'For Frank: “Offer two times for a call with him and his producer by Wednesday.” For Denise: “Answer the reps question by Friday, after the investor call.” For the group lead: “Message the broker directly today.” For Gary: “Send Lauren a three-line recap today.”',
              },
              {
                title: 'Owners and family saved as contacts',
                text: 'Lauren is saved to the Rolodex with a note that her father owns the agency, linked to the message where she joined. When the lender asks who signs, the answer is one look away.',
              },
            ],
          },
        ],
      },
      {
        heading: 'What changed for Gary’s agency',
        blocks: [
          'Lauren was the risk. She arrived three weeks into the conversation and would not scroll up through voice notes. Elena sent her three lines the same afternoon:',
          {
            type: 'callout',
            title: 'The recap',
            text: 'Welcome, Lauren. Where it stands: your father and I agreed to look at a sale next year, nothing signed. What we discussed: a price range based on last year’s commissions, if the two account managers stay. Next step: I send a one-page summary Friday, and we talk the week after.',
          },
          'Lauren replied with two questions about the account managers, which told Elena what the family cared about most. Without the recap, those questions would likely have surfaced much later, as doubts instead of questions.',
        ],
      },
      {
        heading: 'What to copy, with or without software',
        blocks: [
          {
            type: 'list',
            items: [
              '**Treat staff questions as deal questions.** In a small agency, the producer and the account managers carry the relationships. An owner asking about them is asking whether the sale is safe.',
              '**Give every “not yet” a date.** An owner who said no in spring may say yes in autumn. Write down when to ask again.',
              '**Move group leads to a private message fast.** Reply to the broker directly, the same hour if you can.',
              '**Recap for anyone who joins late.** Three lines: where it stands, the number with its condition, the next step with a date.',
              '**Answer the lender from one list.** If the update takes more than ten minutes to write, the pipeline is in too many places.',
            ],
          },
          'The guide to [writing a next step for every deal](/playbooks/write-a-next-step-for-every-deal) covers the date habit, and [turning introductions into contact records](/playbooks/turn-introductions-into-contact-records) covers the Rolodex side.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'In Merger, the messaging accounts you connect sit in one inbox, and you reply in each person’s own app. With your own Anthropic API key, Claude can flag messages that look like a possible deal; nothing goes on the Deal Desk until you approve it. Approved deals keep their conversations attached, contacts live in the Rolodex linked to the message they came from, and confidentiality agreements can go out from your own DocuSign account.',
          WORTH_KNOWING,
        ],
      },
    ],
  },
  {
    slug: 'send-a-recap-when-someone-new-joins-a-deal',
    type: T.guide,
    audience: 'All dealmakers',
    title: 'How to send a three-line recap when someone new joins a deal',
    description:
      'A CFO, a lender or the seller’s daughter joins three weeks in and will not scroll up. Here is the three-line recap to send the day they join, with examples and the mistakes to avoid.',
    dek: 'Deals pick up people as they go. Each new person forms a view of the deal from the first thing they are told. Make sure that is you, in three lines, the same day.',
    published: '2026-11-16',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'Why late joiners matter',
        blocks: [
          'Most deals start between two people and end with six or eight. The buyer adds his CFO to the WhatsApp group. The lender loops in someone from credit on Slack. The seller adds his daughter, who will run the handover. A lawyer appears in week five.',
          'None of them will read three weeks of history. They will ask someone what is going on, or they will skim the last few messages and fill in the rest. Either way, the first account they get becomes their picture of the deal.',
          'If that account comes from you, it is accurate and it is short. If it comes from someone else, or from a screenshot of the wrong message, you spend the next two weeks correcting it.',
        ],
      },
      {
        heading: 'The three lines',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'Where it stands',
                text: 'One sentence on the stage, in plain words. “Price agreed in principle. LOI drafting this week.” Not the history of how you got there.',
              },
              {
                title: 'The number and its condition',
                text: 'The term that matters most, written out in full, with its condition in the same sentence. “Three million, if the lease transfers.” A number without its condition is the most common thing a new person repeats wrongly.',
              },
              {
                title: 'The next step, with a date and an owner',
                text: '“Landlord call Thursday. I send notes Friday.” The new person now knows what happens next, when, and who is doing it.',
              },
            ],
          },
          'That is the whole recap. Send it the day they join, in the app where they joined.',
        ],
      },
      {
        heading: 'What it looks like',
        blocks: [
          {
            type: 'callout',
            title: 'Example',
            text: 'Welcome, Priya. Quick recap: price agreed in principle, LOI drafting this week. Three million if the lease transfers. Landlord call Thursday, I’ll send notes Friday. Happy to walk you through any of it.',
          },
          'The last line is optional, but it gives the new person an easy way to ask a question instead of guessing.',
        ],
      },
      {
        heading: 'Adjust it for who joined',
        blocks: [
          {
            type: 'table',
            head: ['Who joined', 'What they care about', 'Lead with'],
            rows: [
              ['Buyer’s CFO', 'Numbers and what they depend on', 'The number and its condition'],
              ['Lender', 'Timing and what is still open', 'Where it stands and the next date'],
              ['Seller’s family member', 'What was promised and what was not', 'Where it stands, in plain words'],
              ['Lawyer', 'What has been agreed in writing', 'What is agreed, and what is still only discussed'],
              ['Co-broker', 'Who answers what', 'The next step and its owner'],
            ],
          },
          'The three lines stay the same. Only the order and the emphasis change.',
        ],
      },
      {
        heading: 'Mistakes to avoid',
        blocks: [
          {
            type: 'list',
            items: [
              '**Forwarding screenshots instead.** Screenshots carry old numbers, jokes and half-agreed ideas. A new person cannot tell which parts still stand.',
              '**Writing the history.** Nobody needs the story of the first call. They need where things are now.',
              '**Dropping the condition.** “Three million” and “three million if the lease transfers” are different deals. Keep them in one sentence.',
              '**Waiting a few days.** By then the new person has already formed a view from somewhere else.',
              '**Sending it only to them.** If the chat is a group, post the recap in the group. Everyone already in the deal reads the same three lines, and any disagreement shows up now rather than at closing.',
            ],
          },
        ],
      },
      {
        heading: 'When the deal moves again',
        blocks: [
          'A recap is a snapshot. When one of the three lines changes, say so in one message rather than letting the change live only in the chat where it happened.',
          'If the lease call goes well, the second line becomes “Three million, lease transfer confirmed by the landlord on Thursday.” If the date slips, the third line becomes “Landlord call moved to Tuesday. Notes Wednesday.” Short updates like these keep the late joiner, and everyone else, on the same version of the deal.',
          'A useful rule: whenever a new person joins, or whenever one of the three lines changes, post the three lines again. On a busy deal that may be once a week. On a quiet one it may be once a month. Either way, nobody has to reconstruct the deal from scrollback, and nobody can say later that they were working from a different number.',
        ],
      },
      {
        heading: 'Why this helps everyone already in the deal',
        blocks: [
          'A recap written for one new person works as a check for everyone else. If the seller reads “three million if the lease transfers” and thought the lease was settled, you hear about it today, in one message, instead of in a lawyer’s markup.',
          'It also gives you a habit worth keeping: if you cannot write the three lines for a deal, you do not know where it stands. The guide to [writing a next step for every deal](/playbooks/write-a-next-step-for-every-deal) covers the third line in more detail, and [deal numbers in chat](/playbooks/deal-numbers-in-chat-shorthand-vs-written-out-vs-term-summary) covers the second.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'The hard part of a recap is finding the facts, because they are spread across apps: the price on WhatsApp, the condition on LinkedIn, the next step in Slack. In Merger, the messaging accounts you connect sit in one inbox, and you reply in each person’s own app. With your own Anthropic API key, Claude can flag messages that look like a possible deal, and you decide what goes on the Deal Desk. An approved deal keeps its conversations attached, so the facts for the recap are in one place.',
          'The three lines themselves are still yours to write. That is the point: the new person hears it from you.',
          WORTH_KNOWING,
        ],
      },
    ],
  },
  // ── 2026-11-17 ───────────────────────────────────────────────────────────
  {
    slug: 'messages-to-send-in-the-first-week-after-an-loi-is-signed',
    type: T.list,
    audience: 'All dealmakers',
    title: '6 messages to send in the first week after an LOI is signed',
    description:
      'The LOI is signed and everyone relaxes. Six short messages to send in the first week, in the chats the deal already lives in, so the next sixty days start organised.',
    dek: 'A signed letter of intent feels like the finish line. It is the start of diligence, lawyers, lenders and a lot more chat. Here are the six messages that set up the next two months, most of them one or two lines long.',
    published: '2026-11-17',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'Why the first week matters',
        blocks: [
          'For weeks the deal has been two people trading messages: you and the seller, or you and the buyer. The day the LOI comes back signed, that changes. Lawyers join. An accountant joins. A lender wants a call. The seller’s spouse or business partner starts to have opinions.',
          'Everyone is relieved, and relief is when things get skipped. Nobody writes down the timeline because it was in the LOI. Nobody shares who the lawyers are because they will find each other. A week later, three people are asking the same question in three different apps.',
          'The six messages below take about an hour to send in total. Most are two lines. They do one job: make sure everyone starts the next phase with the same picture.',
        ],
      },
      {
        heading: '1. Thank the seller, with the timeline',
        blocks: [
          'Send it the same day the LOI is signed, in the app you have been using with them. Thank them, then put the dates in writing: when diligence should wrap, when you are aiming to close, and what happens next.',
          '**Sounds like:** “Thank you, Ray. Signed copy attached. Plan: diligence wraps by January 15, closing target end of February. I’ll send the first request list Monday.”',
          'A seller who has the dates in front of them worries less and asks less. And when a date slips, you both have the original to talk about.',
        ],
      },
      {
        heading: '2. Who’s who, in one message',
        blocks: [
          'List the people on each side and how to reach them: your lawyer, their lawyer, the accountant, the lender, anyone else who will be asking for things. Name, role and best channel.',
          'This message saves a surprising amount of time. Without it, the seller’s lawyer emails your accountant to ask who your lawyer is, and the answer comes back two days later.',
          'If people are being added to a group chat, send this as the first message in the group so everyone sees it at once.',
        ],
      },
      {
        heading: '3. The first diligence request, not the whole list',
        blocks: [
          'The full request list can run to dozens of items. Sending it all on day one tends to produce silence while the seller works out where to start.',
          'Send the first two or three items instead, with one owner on their side and a date. “Could you send the last three years of tax returns and the current lease by Friday?” Then send the next batch once those arrive.',
          'Track every request where you will see it, with the exact words, the date asked and who owes the answer. The habit of [writing a next step for every deal](/playbooks/write-a-next-step-for-every-deal) works just as well for your own requests.',
        ],
      },
      {
        heading: '4. Which chat is for what',
        blocks: [
          'By week one there is usually a group chat, a few direct threads and some email. Say plainly what goes where. A simple rule many dealmakers use: logistics and scheduling in the group, terms and numbers in writing between the two principals, documents through the channel the lawyers prefer.',
          'It sounds fussy. It prevents the most common week-three problem: a number floated casually in a group, quoted later as if it were agreed.',
        ],
      },
      {
        heading: '5. A check-in with the person who introduced you',
        blocks: [
          'If someone introduced you to this deal, tell them it reached an LOI. One line is enough: “The intro you made in September just signed an LOI. Thank you.”',
          'Introducers rarely hear how things went. The ones who do tend to introduce you again. The guide to [turning introductions into contact records](/playbooks/turn-introductions-into-contact-records) covers keeping track of who opened which door.',
        ],
      },
      {
        heading: '6. A date for the first update',
        blocks: [
          'Finally, tell the seller when they will next hear from you, even if nothing has happened. “I’ll send a short update every Friday until closing.” Then do it.',
          'Silence in diligence reads as trouble, even when everything is fine. A regular, short update removes the guesswork. The list of [weekly buyer updates for your seller](/playbooks/weekly-buyer-update-for-your-seller) has formats that take five minutes.',
        ],
      },
      {
        heading: 'The six at a glance',
        blocks: [
          {
            type: 'table',
            head: ['Message', 'When', 'Why it matters'],
            rows: [
              ['Thanks plus timeline', 'Day of signing', 'Dates both sides can point to'],
              ['Who’s who', 'Day one or two', 'Nobody hunts for a lawyer’s contact'],
              ['First diligence request', 'First week', 'Small asks get answered; long lists stall'],
              ['Which chat is for what', 'First week', 'Terms stay out of casual group threads'],
              ['Check-in with the introducer', 'First week', 'The person who opened the door hears about it'],
              ['Date for the first update', 'End of week one', 'Silence stops reading as trouble'],
            ],
          },
        ],
      },
      {
        heading: 'Keep week one findable in week six',
        blocks: [
          'Six messages across several apps is exactly the kind of thing that gets lost by closing. The timeline went to the seller on WhatsApp, the lawyer’s contact came in a LinkedIn message, the first request was answered in a Telegram group.',
          'In Merger, the messaging accounts you connect sit in one inbox, and you reply to each person in their own app. New names from those conversations can go into your Rolodex, linked to the message they came from. With your own Anthropic API key, Claude can flag messages that look like a possible deal, and you decide what goes on the Deal Desk, where an approved deal keeps its conversations attached.',
          'The habit itself needs no software. Signed is the start: send the six.',
          WORTH_KNOWING,
        ],
      },
    ],
  },
  {
    slug: 'running-late-on-a-deal-deliverable-heads-up-vs-apology-vs-partial-send',
    type: T.comparison,
    audience: 'All dealmakers',
    title: 'Running late on something you promised a buyer: heads-up, apology, or partial send?',
    description:
      'You promised the P&L by Friday and it will not be ready. Comparing three ways to handle a missed deal deadline in chat: a heads-up before, an apology after, or sending part of it now.',
    dek: 'Every deal has a Friday where something you promised is not ready. How you tell the other side matters more than the delay itself. Here is how the three common approaches compare, and the one that usually works best.',
    published: '2026-11-17',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'The short version',
        blocks: [
          {
            type: 'table',
            head: ['Approach', 'Good at', 'Where it breaks'],
            rows: [
              ['Heads-up before the deadline', 'Keeps trust; the other side can plan', 'Only works if you notice the delay in time'],
              ['Apology after the deadline', 'Better than nothing', 'Reads as if you hoped nobody would notice'],
              ['Partial send now, rest later', 'Gives the other side something to work on', 'Can confuse if the partial version is not labelled'],
            ],
          },
          'In practice, the best answer is usually a heads-up that includes a partial send. More on that below.',
        ],
      },
      {
        heading: 'Why small delays cause big problems',
        blocks: [
          'You told a buyer the October P&L would be with him by Friday. On Thursday afternoon the accountant says it needs until Tuesday. It is a four-day delay on one document. It should not matter much.',
          'It matters because of what the buyer does with silence. If Friday passes with nothing, he does not think “the accountant is closing the month”. He thinks something is wrong with the numbers. He mentions it to his partner. By Monday the deal has a mood problem that has nothing to do with the business.',
          'Chat makes this sharper. The buyer can see you were online. He can see his last message was read. A missed deadline in a messaging app feels more personal than one in email.',
        ],
      },
      {
        heading: 'Option 1: a heads-up before the deadline',
        blocks: [
          'Send it as soon as you know, and before the deadline, not on it. Three parts: the new date, the reason in one plain sentence, and what happens in the meantime.',
          '**Sounds like:** “Quick heads-up: the P&L will be with you Tuesday, not today. The accountant is closing October. I’ll send it the moment I have it.”',
          'The new date should be a day, not “early next week”. The reason should be short. A long apology makes a small delay sound like a big one.',
          '**Works when:** you notice the delay at least a few hours before the deadline. Which, if you check your promises each morning, is most of the time.',
        ],
      },
      {
        heading: 'Option 2: an apology after the deadline',
        blocks: [
          'Sometimes the deadline passes before you notice. The message then has to do two jobs: own the miss and give a new date.',
          '**Sounds like:** “I missed Friday on the P&L, sorry. It will be with you Tuesday. The accountant is closing October.”',
          'Keep it to the facts. Do not explain at length, and do not wait for the buyer to ask first. A late apology sent before he chases is still much better than one sent after.',
          '**Works when:** you have already missed it. It is the fallback, not the plan.',
        ],
      },
      {
        heading: 'Option 3: send part of it now',
        blocks: [
          'Often you have something useful even if the full thing is not ready. September’s numbers, a draft with one section missing, the first half of the customer list.',
          'Sending part of it now gives the other side something to work on and shows the delay is real, not a cover for a problem. The risk is confusion: a partial document forwarded without context can be mistaken for the final one.',
          'So label it clearly in the message and, if you can, in the file name. “September P&L attached so you can start. October follows Tuesday.”',
          '**Works when:** the partial version is useful on its own and clearly marked as partial.',
        ],
      },
      {
        heading: 'Side by side',
        blocks: [
          {
            type: 'table',
            head: ['Need', 'Heads-up', 'Apology after', 'Partial send'],
            rows: [
              ['Keeps trust', 'Best', 'Some', 'Good'],
              ['Gives a new date', 'Yes', 'Yes', 'Yes, if you add one'],
              ['Gives the other side something to do', 'No', 'No', 'Yes'],
              ['Risk of confusion', 'Low', 'Low', 'Medium unless labelled'],
              ['Needs you to notice early', 'Yes', 'No', 'Helps'],
            ],
          },
        ],
      },
      {
        heading: 'The combination that usually works',
        blocks: [
          'The strongest version is a heads-up that includes a partial send: new date, short reason, and something useful attached now.',
          '**Sounds like:** “Quick heads-up: the P&L will be with you Tuesday, not today. The accountant is closing October. Sending the September numbers now so you can start.”',
          'Then keep the new date. A second slip on the same item does far more damage than the first. If you need to, set the new date a day later than you think, and deliver early.',
        ],
      },
      {
        heading: 'What to leave out',
        blocks: [
          'Three things make a late message worse. A long explanation, which makes a small delay sound like a crisis. Vague dates such as “soon” or “early next week”, which give the other side nothing to plan around. And blaming someone by name, which puts the buyer in the middle of a problem that is not his.',
          'One more: do not hide the delay inside an unrelated message. A line about the P&L buried under a question about the site visit is easy to miss, and later it looks as if you hoped it would be. Send it on its own.',
        ],
      },
      {
        heading: 'Notice promises before they are due',
        blocks: [
          'The hard part is not writing the message. It is remembering on Thursday what you promised on Monday, in whichever app you promised it. The commitments made in chat rarely make it into a calendar.',
          'A simple habit helps: every promise gets a dated next step on the deal it belongs to. The guide to [writing a next step for every deal](/playbooks/write-a-next-step-for-every-deal) covers the format.',
          'In Merger, the messaging accounts you connect sit in one inbox, so the message where you promised Friday is in the same place as the buyer’s other messages. With your own Anthropic API key, Claude can flag messages that look like a possible deal; you decide what goes on the Deal Desk, where an approved deal keeps its conversations and next steps together.',
          'The habit itself needs no software. Late is fine. Silent is the problem.',
          WORTH_KNOWING,
        ],
      },
    ],
  },
  // ── 2026-11-18 ───────────────────────────────────────────────────────────
  {
    slug: 'machine-shop-broker-working-a-counteroffer-across-messaging-apps',
    type: T.useCase,
    audience: 'Business brokers',
    title: 'How a business broker works one counteroffer through a seller, a buyer and a lender in three messaging apps',
    description:
      'An illustrative walkthrough: a seller counters on WhatsApp, the buyer is on LinkedIn and the lender is in Slack. How a broker keeps the number, the condition and the dates straight.',
    dek: 'A counteroffer rarely arrives as a clean number. It arrives as one line in a chat, with a new condition attached, while you are busy. A walkthrough of one week on one sale.',
    published: '2026-11-18',
    readMinutes: 7,
    illustrative: true,
    sections: [
      {
        heading: 'The sale',
        blocks: [
          'Marcus is a business broker who sells manufacturing and trade businesses. This month his main listing is a machine shop: thirty years old, twenty-two employees, one owner, and a building the owner bought in the nineties and still holds in the same company.',
          'After six weeks of marketing, one buyer is clearly ahead. Rachel runs a small holding company that buys industrial businesses with a bank loan and her own capital. She has sent a written offer for the business and the building together. The seller, Jim, has had it for two days.',
          'Everyone in this sale uses a different app. Jim writes on WhatsApp, usually from the shop floor. Rachel prefers LinkedIn messages during the day. Her lender works in a shared Slack channel. Marcus also has a Telegram group with two other brokers he co-lists with, where he posts updates on the listing.',
        ],
      },
      {
        heading: 'The counter arrives',
        blocks: [
          'On Tuesday at 11:40, while Marcus is on a site visit for another listing, Jim writes on WhatsApp:',
          {
            type: 'callout',
            title: 'The message',
            text: 'Read her offer. I’d do it at her number for the business, but I keep the building and she leases it from me.',
          },
          'In one line, Jim has accepted the price for the business, removed the building from the deal and introduced a lease that does not exist yet. That changes Rachel’s financing, her monthly costs and possibly whether she wants the deal at all.',
          'Two things usually happen next. Either the broker replies from the parking lot with something warm and vague, which Jim reads as agreement. Or the broker forwards a screenshot to the buyer with “thoughts?”, which hands her a negotiation with no context.',
        ],
      },
      {
        heading: 'Where it usually breaks',
        blocks: [
          {
            type: 'list',
            items: [
              '**The condition gets lost.** Rachel hears “Jim accepted your number” from someone in the co-broker group before she hears “for the business only”.',
              '**The lease has no terms.** Nobody has said how long, at what rent, or who pays for the roof. Every party fills that gap with their own assumption.',
              '**The lender hears last.** The bank approved a loan that included real estate. Without it, the structure changes, and the lender learns that from Rachel a week later.',
              '**The dates drift.** Jim expects an answer “soon”. Rachel expects to talk to her lender first. Nobody wrote down when the next message is due.',
            ],
          },
        ],
      },
      {
        heading: 'The same week, in one workspace',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'Every conversation in one list',
                text: 'Marcus connects the WhatsApp, LinkedIn, Slack and Telegram accounts he already uses. Jim, Rachel, the lender channel and the co-broker group sit in one inbox, and each reply goes out in the app the other person chose.',
              },
              {
                title: 'The counter flagged for review',
                text: 'With his own Anthropic API key connected, Claude flags Jim’s message as a possible deal. Marcus reads the whole conversation before doing anything with it. Nothing goes on the Deal Desk until he approves it.',
              },
              {
                title: 'A holding reply with a time',
                text: 'From the parking lot, Marcus sends Jim one line: “Got it, thanks. I’ll call you by 4 today.” Jim knows he has been heard, and Marcus has the afternoon.',
              },
              {
                title: 'The counter written out',
                text: 'On the Deal Desk, the machine shop now reads: business at Rachel’s number; building retained by seller; lease terms not stated; next step, call Jim by 4 PM. The missing piece is visible: the lease.',
              },
              {
                title: 'One recap for the buyer',
                text: 'Before Rachel hears it anywhere else, Marcus writes to her on LinkedIn with the counter in full, condition included, and a date for her answer.',
              },
            ],
          },
        ],
      },
      {
        heading: 'What Marcus actually sent',
        blocks: [
          'At 3:50 he called Jim and asked one question: what lease would he offer? Jim said ten years, at roughly what the shop would pay a landlord today, with two renewal options. Marcus wrote it back to him on WhatsApp so it existed in writing:',
          {
            type: 'callout',
            title: 'To the seller',
            text: 'To confirm what we discussed: her number for the business, you keep the building, ten-year lease at market rent with two five-year options. I’ll put this to Rachel today and come back to you by Friday.',
          },
          'Then to Rachel, on LinkedIn:',
          {
            type: 'callout',
            title: 'To the buyer',
            text: 'Jim accepts your number for the business. He wants to keep the building and lease it to you: ten years at market rent, two five-year options. Rent figure to follow from his accountant. Can you check this with your lender and reply by Friday?',
          },
          'Rachel forwarded the message to the lender channel herself. The lender asked one question, about the length of the lease, which Marcus had already written down. The co-broker group got a single line: “Counter on the machine shop, details with buyer, answer due Friday.”',
        ],
      },
      {
        heading: 'What to copy, with or without software',
        blocks: [
          {
            type: 'list',
            items: [
              '**Never answer a counter from the hallway.** Reply with a time, not a position.',
              '**Write the counter out in full.** Number, what is included, what is excluded, and what is still unstated. The unstated part is usually where the deal turns.',
              '**Confirm it back to the sender.** One message that starts “To confirm” turns a phone call into a record.',
              '**Tell the other side before anyone else does.** In a co-listed deal, word travels fast and loses its conditions on the way.',
              '**Put a date on every reply you owe.** “By Friday” is a promise both sides can hold you to.',
            ],
          },
          'For the habit behind the second point, see [deal numbers in chat](/playbooks/deal-numbers-in-chat-shorthand-vs-written-out-vs-term-summary). For the last one, see the guide to [writing a next step for every deal](/playbooks/write-a-next-step-for-every-deal).',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'In Merger, the messaging accounts you connect sit in one inbox, and you reply in each person’s own app. With your own Anthropic API key, Claude can flag messages that look like a possible deal; nothing goes on the Deal Desk until you approve it. Approved deals keep their conversations attached, contacts live in the Rolodex linked to the message they came from, and confidentiality agreements can go out from your own DocuSign account.',
          'The counter, the confirmation and the reply are still yours to write. Merger keeps them in one place so you can find them on Friday.',
          WORTH_KNOWING,
        ],
      },
    ],
  },
  {
    slug: 'tell-a-buyer-the-seller-chose-someone-else',
    type: T.guide,
    audience: 'Business brokers',
    title: 'How to tell a buyer the seller chose someone else, and keep him for the next listing',
    description:
      'The seller picked another buyer. Here is the three-line message to send the ones who lost, the same day, with examples, what to leave out and what to write down afterwards.',
    dek: 'Every sale has one buyer who wins and several who do not. The ones who do not are your buyer list for the next listing. How you tell them decides whether they open your next message.',
    published: '2026-11-18',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'Why this message matters',
        blocks: [
          'When a seller accepts an offer, the broker’s attention goes to the winner: the LOI, diligence, the lender. The other serious buyers, the ones who signed the NDA, read the numbers and maybe made an offer, often hear nothing for weeks.',
          'They find out some other way. A co-broker mentions it, or the closing shows up on LinkedIn. What they remember is not that they lost. It is that nobody told them.',
          'Those buyers are the most valuable names on your list. They know your process, they have shown they can move, and they have told you what they want. A short, honest message the day the decision is made keeps them reading your next listing.',
        ],
      },
      {
        heading: 'The three lines',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'Thanks, by name, for the work they did',
                text: 'Be specific. “Thank you for the time on Harbor Signs, and for turning the questions around so fast” reads very differently from “thanks for your interest”.',
              },
              {
                title: 'The reason, in one sentence',
                text: 'Give the real reason if you can share it: timing, structure, certainty of financing. “The seller went with a buyer who could close in January.” Do not share the winning offer or the other buyer’s name.',
              },
              {
                title: 'What you will send them next, and when',
                text: '“I have two print shops coming to market in the spring. You’ll see them before the list does.” Only promise what you can do.',
              },
            ],
          },
          'Send it the same day the seller decides, in the app where you have been talking to that buyer.',
        ],
      },
      {
        heading: 'What it looks like',
        blocks: [
          {
            type: 'callout',
            title: 'Example',
            text: 'Mark, thank you for the work on Harbor Signs. The seller went with a buyer who could close in January. I have two print shops coming in the spring and you’ll see them first.',
          },
          'Three sentences. No apology paragraph, no numbers from the other side, no “unfortunately” at the top. A fact and a next step.',
        ],
      },
      {
        heading: 'Adjust it for how far they got',
        blocks: [
          {
            type: 'table',
            head: ['How far they got', 'What to add', 'What to leave out'],
            rows: [
              ['Asked for the teaser only', 'Nothing. Two lines is enough.', 'The reason, unless they ask'],
              ['Signed the NDA and read the package', 'What they would need to win next time, if it is clear', 'Details from the package they no longer need'],
              ['Made an offer', 'A call, if they want one', 'The winning number or terms'],
              ['Was the backup buyer', 'That you will tell them first if the deal falls through', 'Any hint that it will'],
            ],
          },
          'If a buyer was your backup, say so plainly and agree how long they are willing to wait. A backup who hears nothing for six weeks is not a backup.',
        ],
      },
      {
        heading: 'Mistakes to avoid',
        blocks: [
          {
            type: 'list',
            items: [
              '**Waiting until closing.** Closing may be months away. The decision is the day to tell them.',
              '**Sharing the other offer.** It breaks the seller’s confidence and invites a re-bid nobody asked for.',
              '**Writing a long apology.** It reads as guilt, and it buries the one useful sentence.',
              '**Promising “first look” at everything.** Send them what fits what they told you, not every listing.',
              '**Sending one message to the whole group.** If several buyers were in a shared group, still tell each one directly. Nobody wants to learn they lost in front of the others.',
            ],
          },
        ],
      },
      {
        heading: 'Afterwards: write down what they want',
        blocks: [
          'The message is half the job. The other half is making “you’ll see them first” true. While the deal is fresh, write down what that buyer told you they want: industry, region, size, whether the owner needs to stay, how they finance. Use their words.',
          'Put the note where you will find it when the next listing comes in, next to the conversation where they said it. In three months you will not remember which buyer wanted sign shops in the Midwest and which wanted print shops anywhere.',
          'If a buyer keeps looking at listings and never bids, the same note helps. The guide on [following up on a quiet deal](/playbooks/follow-up-messages-that-restart-a-quiet-deal) covers when to ask again, and [closing a dead deal without burning the relationship](/playbooks/close-a-dead-deal-without-burning-the-relationship) covers the seller side of the same habit.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'In Merger, the messaging accounts you connect sit in one inbox, so every buyer who looked at the listing is in one list, whichever app they used. You reply in each person’s own app. Contacts live in the Rolodex, linked to the message they came from, so the note about what a buyer wants sits next to the conversation where they said it. With your own Anthropic API key, Claude can flag messages that look like a possible deal, and you decide what goes on the Deal Desk.',
          'The message itself is still yours to write. That is the point: the buyer hears it from you, on the day it happened.',
          WORTH_KNOWING,
        ],
      },
    ],
  },
  // ── 2026-11-19 ───────────────────────────────────────────────────────────
  {
    slug: 'what-to-send-every-live-deal-before-a-holiday-week',
    type: T.list,
    audience: 'All dealmakers',
    title: 'What to send every live deal before a holiday week',
    description:
      'Holiday weeks slow every deal down. Seven things to send, check and write down before the break, so a quiet week does not read as a cooling deal.',
    dek: 'Nobody minds a slow week at Thanksgiving or the end of the year. What people notice is a deal that goes from daily messages to nothing. Here is what to send before everyone logs off, and what to set up for the day you come back.',
    published: '2026-11-19',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'Why the week before matters',
        blocks: [
          'In a normal week, a live deal produces a steady trickle of messages: a question from the buyer, a document from the seller, a lender asking for one more number. In a holiday week the trickle stops. Sellers travel, counsel is out from Wednesday, and lenders go quiet until the following Monday.',
          'The pause itself is harmless. The problem is how silence reads from the other side. A seller who heard from you every day and then hears nothing for nine days starts to wonder whether the buyer has cooled. A buyer who is waiting on a document and gets no word starts to look at the next listing.',
          'A few short messages before the break take that question off the table. Here is what to send, in roughly the order to send it.',
        ],
      },
      {
        heading: 'Seven things to do before the break',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: '1. Make a list of every live deal',
                text: 'Not every conversation, only the deals where someone is waiting on someone. Go app by app: the WhatsApp seller, the Telegram buyers, the LinkedIn thread with the lender. If a deal has no next step, it is not live, and it does not need a message this week.',
              },
              {
                title: '2. Send each one a four-line message',
                text: 'Where it stands, in one sentence. What you are waiting on, and from whom. What happens before the break, if anything. The day you will pick it up. Send it on the Monday or Tuesday of the holiday week, while people are still reading.',
              },
              {
                title: '3. Say what will not happen this week',
                text: 'If the buyer’s lender will not look at the file until the 30th, say so to the seller now. Bad news before the break is a plan. The same news after the break is a surprise.',
              },
              {
                title: '4. Answer every open question you owe',
                text: 'Search for messages that end with a question mark and no reply from you. The holiday is the worst time to leave a buyer’s question hanging, because it will hang for nine days instead of two.',
              },
              {
                title: '5. Confirm anything said on a call, in writing',
                text: 'If a seller agreed to something on a call the week before, write it back to them before the break. “To confirm from Thursday: you’ll send the lease by December 4.” Memories do not improve over a long weekend.',
              },
              {
                title: '6. Tell people who is covering, if anyone',
                text: 'If you are fully offline, say so and give the day you are back. If a colleague is watching your deals, name them and say what they can decide and what waits for you.',
              },
              {
                title: '7. Put the pick-up date where you will see it',
                text: 'Each message promised a day. Write it next to the deal, not in a separate list you will forget you made. On the first morning back, that is your to-do list.',
              },
            ],
          },
        ],
      },
      {
        heading: 'What the four-line message looks like',
        blocks: [
          {
            type: 'callout',
            title: 'Example, to a seller',
            text: 'Quick one before the holiday. We’re waiting on your Q3 numbers. No rush this week. I’ll pick it up Monday the 30th. Happy Thanksgiving.',
          },
          {
            type: 'callout',
            title: 'Example, to a buyer',
            text: 'Before the break: the seller is reviewing your questions on the lease. His counsel is out until the 30th, so expect answers that week. I’ll send them the day they arrive.',
          },
          'Short, specific, and with a date. No pressure to reply, and no “circling back” with nothing new in it. If you want more on that habit, the list of [follow-up messages that restart a quiet deal](/playbooks/follow-up-messages-that-restart-a-quiet-deal) covers the general case.',
        ],
      },
      {
        heading: 'What not to send',
        blocks: [
          {
            type: 'list',
            items: [
              '**A group blast to every contact.** A holiday card to your whole list is fine. It is not a deal update, and it does not replace the four lines to each live deal.',
              '**New asks with a holiday deadline.** “Can you get me the tax returns by Wednesday?” to a seller who is packing the car does not get you the tax returns. It gets you a seller who feels pushed.',
              '**A price change or a new condition.** If something material changed, call first and write it down after. Do not drop it in chat on the way out of the office.',
              '**Silence because the deal feels fine.** Fine deals are the ones that drift. The message costs a minute.',
            ],
          },
        ],
      },
      {
        heading: 'The first morning back',
        blocks: [
          'Start with the dates you promised. Every deal that got a “I’ll pick it up Monday” gets a message that morning, even if all it says is that you are back and the next step is still the same.',
          'Then read anything that arrived during the break, oldest first. The guide to [writing a next step for every deal](/playbooks/write-a-next-step-for-every-deal) is a good way to reset each one, and if a buyer or seller went quiet over the break, [the weekly review from your messages](/playbooks/run-a-weekly-deal-review-from-your-messages) is a quick way to see which.',
          'If a seller is waiting to hear how buyers are getting on, the [weekly buyer update for your seller](/playbooks/weekly-buyer-update-for-your-seller) is a good format for the first update after the break.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'In Merger, the messaging accounts you connect sit in one inbox, so the list of live deals is one list instead of six apps. You reply in each person’s own app. Approved deals sit on the Deal Desk with their conversations attached, so the pick-up date sits next to the message it came from. With your own Anthropic API key, Claude can flag messages that look like a possible deal while you are away, and nothing goes on the Deal Desk until you approve it.',
          'The four lines are still yours to write. Merger keeps them, and the replies, in one place for the first morning back.',
          WORTH_KNOWING,
        ],
      },
    ],
  },
  {
    slug: 'exclusive-vs-first-look-vs-off-market-what-a-broker-means-by-only-you',
    type: T.comparison,
    audience: 'Buyers and investors',
    title: 'Exclusive, first look or off-market: what a broker means by “only showing this to you”',
    description:
      'A broker says a deal is only being shown to you, for now. Comparing what that line can mean, what each version is worth, and the one question to ask before you approve it.',
    dek: '“Off market. Only showing this to you for now.” It might be a real head start, a short window before a wider release, or a line that goes to several buyers at once. The words are the same. The deal is not. Here is how to tell which one you have.',
    published: '2026-11-19',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'The short version',
        blocks: [
          {
            type: 'table',
            head: ['What it is', 'What you usually get', 'How to recognise it'],
            rows: [
              ['A written exclusive', 'A defined period where the seller talks only to you', 'There is a date, and usually a document or a clause in the LOI'],
              ['A first look', 'A head start of days or weeks before a wider release', 'The broker can tell you when the wider release happens'],
              ['“Off market” used loosely', 'The deal is not on a listing site, but several buyers may have it', 'Answers about timing and other buyers stay vague'],
            ],
          },
          'None of these is good or bad on its own. A first look with an honest date is worth more than an exclusive that only exists in a chat message. What matters is knowing which one you have before you spend time on the deal.',
        ],
      },
      {
        heading: 'A written exclusive',
        blocks: [
          'A real exclusive has edges: a start date, an end date, and some statement of what the seller will not do in between, usually that they will not negotiate with other buyers. In small business sales it often arrives with or after the LOI, as a no-shop or exclusivity period. Before an LOI, a true exclusive is less common, because the seller has not yet seen a number.',
          'If a broker offers an exclusive before an LOI, it is reasonable to ask what it covers and to have it written down, even in one line of chat: “Confirming you won’t show this to other buyers until December 15.” A line like that is a record. A feeling that you are the only one is not.',
        ],
      },
      {
        heading: 'A first look',
        blocks: [
          'A first look is the most common honest version of “only you”. The broker is showing the deal to a short list, or to one buyer, before sending it wider. You get time to read the numbers and ask questions without competition, and the broker gets a fast read on the price.',
          'It is worth a lot if you can move. It is worth very little if the window closes before you have the information to decide. So the useful questions are about time: when does the wider release happen, and what would you need to see from me before then?',
          {
            type: 'callout',
            title: 'One line to send',
            text: 'Thanks. Until what date, and what happens after it?',
          },
          'A broker running a real first look can usually answer that in one message. “Through the 15th, then it goes to our list” is a good answer. It tells you how much work to do this week.',
        ],
      },
      {
        heading: '“Off market” used loosely',
        blocks: [
          'Sometimes “off market” only means the deal is not on a public listing site. The broker may be sending the same message to ten buyers in ten chats, each worded as if it were personal. That is not dishonest in itself; it is how many deals move. But it changes how fast you need to be, and how much the word “only” is worth.',
          'The signs are in the answers. If you ask about timing and get “soon”, or ask whether others have it and get “a couple of people might take a look”, treat it as an open process. Move at the pace of an open process, and do not let the word “only” push you into skipping steps.',
        ],
      },
      {
        heading: 'How to read the answer',
        blocks: [
          {
            type: 'table',
            head: ['If the broker says', 'It probably means', 'What to do next'],
            rows: [
              ['A date and what happens after', 'A first look or an exclusive with edges', 'Plan your work back from the date'],
              ['“The owner wants an answer soon”', 'Urgency without a window', 'Ask what “soon” is, in days'],
              ['“A few people might look”', 'An open process', 'Move as you would on a listed deal'],
              ['Silence on the question', 'You do not know yet', 'Ask once more, then decide how much time to spend'],
            ],
          },
          'Whatever the answer, write it down next to the conversation it came from. Two weeks later, “he said through the 15th” is easy to check if it is in front of you, and easy to misremember if it is not.',
        ],
      },
      {
        heading: 'Mistakes to avoid',
        blocks: [
          {
            type: 'list',
            items: [
              '**Treating “only you” as an exclusive.** Unless there is a date and a commitment, it is a head start at most.',
              '**Rushing because of the word.** Urgency is a reason to ask about timing, not a reason to skip the NDA or the numbers.',
              '**Asking about other buyers by name.** The broker should not tell you, and asking puts them in an awkward spot. Ask about timing instead.',
              '**Forgetting the date you were given.** A first look that ends while you are waiting on a lender is just a missed deal.',
            ],
          },
          'For what usually comes next, see [sending an NDA without retyping names from chat](/playbooks/send-an-nda-without-retyping-names-from-chat), and for the habit of reading a flag before approving it, [AI deal triage without giving up judgment](/playbooks/ai-deal-triage-without-giving-up-judgment).',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'In Merger, the messaging accounts you connect sit in one inbox, and you reply in each person’s own app. With your own Anthropic API key, Claude can flag a message like “only showing this to you” as a possible deal. It is a suggestion: you ask your question first, and nothing goes on the Deal Desk until you approve it. Approved deals keep the conversation attached, so the date the broker gave you sits next to the deal.',
          'Whether the window is real is still a question for you to ask. Merger keeps the answer where you will find it.',
          WORTH_KNOWING,
        ],
      },
    ],
  },
  // ── 2026-11-20 ───────────────────────────────────────────────────────────
  {
    slug: 'cabinet-shop-broker-keeping-a-sale-confidential-through-buyer-site-visits',
    type: T.useCase,
    audience: 'Business brokers',
    title: 'How a business broker keeps a sale confidential through three buyer site visits arranged in three messaging apps',
    description:
      'An illustrative walkthrough: three buyers want to see a cabinet shop whose employees do not know it is for sale. How a broker settles who, when and what gets asked, in writing.',
    dek: 'A site visit is the best sign a buyer is serious. It is also the moment a quiet sale is most likely to stop being quiet. A walkthrough of one listing, three visits and eighteen employees who did not find out.',
    published: '2026-11-20',
    readMinutes: 7,
    illustrative: true,
    sections: [
      {
        heading: 'The listing',
        blocks: [
          'Elena is a business broker who sells trade and light manufacturing businesses. Her current listing is a custom cabinet shop: twenty-four years old, eighteen employees, one owner. Tom built it from a two-car garage and wants to retire within two years.',
          'Tom has one firm condition. His team cannot find out the shop is for sale until a buyer is signed and he can tell them himself. Several of his people have been with him for over a decade. He does not want them hearing it from a stranger walking through the spray booth.',
          'After a month of marketing, three buyers have signed NDAs and want to see the shop. Each one found Elena in a different place. Kevin, who owns a millwork company two towns over, writes on LinkedIn. Priya, a former operations manager buying her first business with an SBA-backed loan, prefers WhatsApp. A small holding company is represented by its deal lead, Sam, who sends everything on Telegram. Tom himself only uses WhatsApp, usually from the shop floor.',
        ],
      },
      {
        heading: 'How the visit requests arrive',
        blocks: [
          'Within the same week, all three buyers ask to come by. None of them asks the same way.',
          {
            type: 'list',
            items: [
              '**Kevin, on LinkedIn:** “Can I swing by Tuesday and see the shop? Might bring my partner.”',
              '**Priya, on WhatsApp:** “Would love to walk through the operation. Any day next week works.”',
              '**Sam, on Telegram:** “Our ops guy wants to see the CNC line and talk to whoever runs it. Thursday?”',
            ],
          },
          'Each message is reasonable on its own. Read together, they contain one buyer bringing an unnamed second person, one buyer with no time attached, and one buyer who wants to interview a key employee who does not know the shop is for sale.',
        ],
      },
      {
        heading: 'Where it usually breaks',
        blocks: [
          {
            type: 'list',
            items: [
              '**The extra person.** “Might bring my partner” turns into two people Elena has never met, one of whom has not signed an NDA.',
              '**The cover story drifts.** Tom tells his foreman one buyer is an insurance inspector and tells the office manager the next one is a supplier. By the third visit, someone notices the stories do not match.',
              '**Questions go to staff.** A buyer asks a machinist how much overtime he has worked this year. It is a fair question. It is also how rumors start.',
              '**Follow-up questions scatter.** After each visit, the buyer sends questions in their own app, the seller answers some of them in another, and nobody is sure which answers went to whom.',
            ],
          },
        ],
      },
      {
        heading: 'Four things, settled in writing',
        blocks: [
          'Elena does not say yes to any visit until four things are settled, and she settles them in the same chat each buyer used to ask.',
          {
            type: 'steps',
            items: [
              {
                title: 'Who is coming, by name',
                text: 'She replies to Kevin: “Happy to set it up. Who will be with you? I’ll need them on the NDA too.” His partner turns out to be his son, who signs the same day.',
              },
              {
                title: 'When, and what Tom tells his team',
                text: 'Tom and Elena agree one rule for all three visits: after 5 PM, once the crew has left, described to anyone who asks as a meeting with a possible equipment supplier. One story, used every time.',
              },
              {
                title: 'What buyers will not ask staff',
                text: 'She tells Sam the CNC line can be seen, but the conversation with the lead machinist waits until after an LOI, with Tom’s agreement. Until then, questions about people go to Tom.',
              },
              {
                title: 'Where questions go after',
                text: 'Every buyer gets the same line: “After the visit, send me your questions here and I’ll get Tom’s answers back to you in this chat.” Tom answers once; Elena relays.',
              },
            ],
          },
          'Then she sends Tom the details of each visit in his own WhatsApp chat: the day, the time, the names, and anything the buyer said they wanted to see. Tom is never surprised by who walks in.',
        ],
      },
      {
        heading: 'The visits',
        blocks: [
          'Kevin and his son come on Tuesday at 5:30. Priya comes the following Monday at 6. Sam and his operations lead come on Thursday after the line shuts down; they see the CNC machines and the maintenance logs Tom prepared, and the machinist interview goes onto the list for after an LOI.',
          'After each visit, the questions come back in each buyer’s app, as agreed. Elena collects them, sends them to Tom in one message, and returns his answers in the chat each question came from. When two buyers ask the same thing about the lease, Tom answers once and both get the same answer.',
          {
            type: 'callout',
            title: 'The line Elena sends after each visit',
            text: 'Thanks for coming by. Send me anything you want to ask Tom here, and I’ll come back with his answers by Friday. Please keep any questions about the team for him, not the staff.',
          },
          'Eighteen employees go home on three different evenings without knowing anything has changed. Six weeks later, Kevin signs an LOI, and Tom tells his team himself, on a Monday morning, in the way he planned.',
        ],
      },
      {
        heading: 'What made the difference',
        blocks: [
          'None of this needed a new system. It needed Elena to answer three visit requests with the same four questions, in writing, before agreeing to a time. It needed one cover story instead of three. And it needed every follow-up question to come back through one person.',
          'The hard part was keeping track. Three buyers in three apps, one seller in a fourth chat, and visit details that had to match exactly. If you broker sales like this, the guide to [sell-side buyer conversations](/playbooks/business-broker-sell-side-buyer-conversations) covers the wider process, and [sending an NDA without retyping names from chat](/playbooks/send-an-nda-without-retyping-names-from-chat) covers the step before any visit.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'In Merger, the messaging accounts Elena connects sit in one inbox, so Kevin’s LinkedIn thread, Priya’s WhatsApp chat, Sam’s Telegram messages and Tom’s WhatsApp all sit in one list, and she replies to each in its own app. With her own Anthropic API key, Claude can flag a visit request as a possible deal; nothing goes on the Deal Desk until she approves it. Each approved deal keeps its conversation attached, so the visit time, the names and the agreed rules sit next to the messages they came from. NDAs go out from her own DocuSign account.',
          'The four questions are still hers to ask. Merger keeps the answers in one place.',
          WORTH_KNOWING,
        ],
      },
    ],
  },
  {
    slug: 'send-a-seller-an-agenda-before-the-first-call',
    type: T.guide,
    audience: 'Brokers, search funders and acquirers',
    title: 'How to send a seller a three-line agenda before the first call',
    description:
      'A first call with an owner goes better when he knows what is coming. What to put in a three-line agenda, where to send it, an example, and what to do the same day after the call.',
    dek: 'From the owner’s side, a first call is a stranger asking about the thing he spent twenty years building. Without an agenda, it feels like an audit. Three lines, sent the day before in the chat he already uses, change how the call starts.',
    published: '2026-11-20',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'Why a first call needs an agenda',
        blocks: [
          'Most first calls with business owners are booked in a chat: a LinkedIn reply, a WhatsApp message, a “sure, Thursday works” on Telegram. Then nothing happens until the call. The owner spends the time in between wondering what you will ask, whether you will want his financials, and whether he has already said too much.',
          'He arrives guarded. The first ten minutes go on establishing that you are not about to ask for his tax returns. An agenda sent the day before spends those ten minutes for you.',
          'It also tells him something about how you work. A buyer or broker who writes down what they will cover, and then covers it, is easier to trust with the next step.',
        ],
      },
      {
        heading: 'The three lines',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'What you would like to cover',
                text: 'In a few words, not a list of twenty questions. “I’d like to hear how the business started and what you want next.” Open topics that let him talk about what he knows best.',
              },
              {
                title: 'What you will tell him',
                text: 'The call is two-way. “I’ll share how I work and who I work with.” Owners want to know who they are talking to as much as you want to know about the business.',
              },
              {
                title: 'What you might ask for after',
                text: 'This is the line that matters most. “If it fits, I may ask for last year’s numbers after. Nothing to prepare.” It tells him nothing is being taken from him on the call itself.',
              },
            ],
          },
          'Three lines is enough. Longer agendas read like a checklist, and a checklist reads like diligence. Save that for later.',
        ],
      },
      {
        heading: 'An example',
        blocks: [
          {
            type: 'callout',
            title: 'Sent the day before, on WhatsApp',
            text: 'Looking forward to tomorrow at 10. I’d like to hear how the business started and what you want next. I’ll share how I work and who I work with. If it fits, I may ask for last year’s numbers after. Nothing to prepare.',
          },
          'Four sentences, including the time. It confirms the call, sets the tone and removes the biggest worry before it comes up. If he replies with something he wants to cover, even better: now you know what is on his mind.',
        ],
      },
      {
        heading: 'Where and when to send it',
        blocks: [
          {
            type: 'list',
            items: [
              '**In the chat where he agreed to the call.** Not a new email thread. If he said yes on LinkedIn, send it on LinkedIn. He will find it where he expects it.',
              '**The day before, during working hours.** Early enough that he reads it calmly, late enough that he remembers it.',
              '**With the time in it.** Restating the time doubles as a confirmation, and catches the call that was about to be missed because of a time zone.',
              '**Without attachments.** No deck, no questionnaire. Those can come later if the call goes well.',
            ],
          },
        ],
      },
      {
        heading: 'What to avoid',
        blocks: [
          {
            type: 'list',
            items: [
              '**Asking for documents before the call.** It turns an introduction into a request, and many owners will cancel rather than send anything.',
              '**Talking about valuation.** If the agenda mentions price or multiples, the call becomes a negotiation before either of you knows if there is a deal.',
              '**Fund or firm jargon.** “Investment thesis” and “platform acquisition” mean nothing to most owners. Say what you would actually do.',
              '**Promising things you may not do.** If you are not sure you will ask for numbers, say “might”. Then keep the promise either way.',
            ],
          },
        ],
      },
      {
        heading: 'After the call, the same day',
        blocks: [
          'The agenda is a promise about the call. The follow-up is a promise about what comes next. Before the end of the day, send one short message in the same chat: thank him, name the one thing you will do next, and give it a day.',
          {
            type: 'callout',
            title: 'Example follow-up',
            text: 'Thanks for the time today. As discussed, could you send last year’s P&L when you have a moment? I’ll come back to you by next Thursday with how I’d think about it.',
          },
          'Then write that next step down next to the deal, with a date and an owner. The guide to [writing a next step for every deal](/playbooks/write-a-next-step-for-every-deal) covers the habit. If you are running a search, the walkthrough of [search fund outreach without a CRM](/playbooks/search-fund-broker-outreach-without-a-crm) shows how first calls fit into a hundred owner conversations.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'In Merger, the messaging accounts you connect sit in one inbox, so the LinkedIn reply where an owner agreed to a call and the WhatsApp chat where you send the agenda are in the same list. You reply in each person’s own app. With your own Anthropic API key, Claude can flag a conversation that looks like a possible deal, and nothing goes on the Deal Desk until you approve it. Approved deals keep the conversation attached, so the agenda, his reply and the next step you promised sit together.',
          'The three lines are still yours to write. Merger keeps them where you will see them before the next call.',
          WORTH_KNOWING,
        ],
      },
    ],
  },
  // ── 2026-11-21 ───────────────────────────────────────────────────────────
  {
    slug: 'questions-to-ask-when-a-buyer-says-financing-is-lined-up',
    type: T.list,
    audience: 'Brokers, sellers’ advisors and acquirers',
    title: 'Seven questions to ask when a buyer says the financing is lined up',
    description:
      '“Financing is lined up” can mean a signed term sheet or a coffee with a banker. Seven short questions to ask in chat before you take the offer to the seller.',
    dek: 'A buyer sends a number, a closing date and four reassuring words: financing is lined up. Before that offer goes to the seller, seven questions turn the reassurance into something you can check.',
    published: '2026-11-21',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'Why the phrase needs questions',
        blocks: [
          'Offers in chat arrive short. “We’re at 3.1. Financing is lined up, can close in 60 days.” There is a buyer, a number and a date, and it reads like a deal.',
          'The weak part is the middle sentence. “Lined up” covers everything from a signed commitment to a first meeting with a bank that went well. Both buyers mean it honestly. Only one of them closes in 60 days. The other comes back in week seven with a lender’s conditions and a lower price.',
          'You do not need to interrogate the buyer. You need a few plain questions, asked early and in writing, so that the offer you take to the seller is the offer that will still be standing at closing. Most buyers with real financing answer them in one message, and are glad someone asked.',
        ],
      },
      {
        heading: 'The seven questions',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'Who is the lender?',
                text: 'A name, not a category. “A regional bank” and “our SBA lender” are both fine answers to start with, but a lender’s name tells you how far along the conversation is and lets the seller’s side judge how this kind of lender usually behaves.',
              },
              {
                title: 'What do you have in writing from them?',
                text: 'This is the question that separates the two buyers. A signed term sheet or commitment letter is one thing. An email that says “happy to look at it” is another. Both are worth knowing about. Ask which one it is.',
              },
              {
                title: 'What is the lender still waiting for?',
                text: 'Almost every commitment has conditions: an appraisal, a quality of earnings review, the seller’s tax returns, a personal guarantee. Knowing the list now tells you what the seller will be asked for, and when.',
              },
              {
                title: 'How much of the price is the loan, and where does the rest come from?',
                text: 'An offer is usually a mix: a loan, the buyer’s own money, sometimes a seller note or outside investors. Ask for the split in plain words. If part of it depends on the seller carrying a note, the seller needs to hear that before he hears the headline number.',
              },
              {
                title: 'Does the loan depend on anything in the deal itself?',
                text: 'Lenders often care about a lease being assigned, a key employee staying, or the seller staying on for a transition. If the financing depends on one of those, it is a condition of the offer, even if nobody wrote it that way.',
              },
              {
                title: 'Has this lender closed a deal like this before?',
                text: 'A lender that has done many acquisitions of this size and type will move through its own process faster than one doing its first. The buyer usually knows. It is a polite question and the answer is often revealing.',
              },
              {
                title: 'What happens to the timeline if the lender is slower than expected?',
                text: 'Sixty days is a plan, not a promise. Ask what the buyer would do if approval took longer: extend, bring more equity, or step back. Better to know the fallback now than to find out from a missed date.',
              },
            ],
          },
        ],
      },
      {
        heading: 'How to ask without sounding like an audit',
        blocks: [
          'Seven questions in one message reads like a form. In practice two or three carry most of the weight, and the rest come up naturally over the following days.',
          {
            type: 'callout',
            title: 'A first reply that covers the important part',
            text: 'Thanks, that’s a strong start. Is the financing a signed term sheet from a lender, or a conversation with one? And roughly how much of the 3.1 is the loan? I’d like to give the seller the full picture when I share your offer.',
          },
          'The last sentence does the work. It tells the buyer why you are asking: not because you doubt him, but because the seller will ask you. Most buyers would rather answer you than have their offer presented with a question mark next to it.',
          {
            type: 'list',
            items: [
              '**Ask in the chat where the offer arrived.** If the number came on Telegram, ask on Telegram. The answer then sits next to the offer it qualifies.',
              '**Ask before you forward the offer.** Once the seller has heard “3.1, financing lined up”, he anchors on it. It is easier to share a qualified offer once than to correct an exciting one later.',
              '**Write down the answer in his words.** “Term sheet from the bank, 70% loan, rest is our money” is a sentence you will want word for word in six weeks.',
            ],
          },
        ],
      },
      {
        heading: 'Signs to slow down',
        blocks: [
          {
            type: 'list',
            items: [
              '**No lender name, even after you ask.** It usually means the financing is an idea rather than a process.',
              '**“We’ll figure out the structure later.”** The structure is the offer. A number without it is a starting point for a conversation, not something to take to the seller as a bid.',
              '**The split depends on the seller.** If most of the gap is a seller note the seller has not agreed to, the offer is smaller than it looks.',
              '**The closing date came before the lender.** A date chosen to sound competitive is not the same as a date the lender has agreed to.',
            ],
          },
          'None of these means the buyer is wrong for the deal. Many good buyers start with a conversation and finish with a commitment. They just mean the offer belongs in a different place on your list until the answers come in. The list of [chat replies that look like agreement and are not](/playbooks/chat-replies-that-look-like-agreement-and-are-not) covers the same habit for other phrases.',
        ],
      },
      {
        heading: 'After the answers come in',
        blocks: [
          'Write the offer out once, in full, with the financing in it. “3.1 total. Signed term sheet from the bank for 70%, buyer equity for the rest, conditional on the lease assignment. Target close in 60 days.” That is the sentence the seller should hear. The comparison of [deal numbers in shorthand, written out, or as a term summary](/playbooks/deal-numbers-in-chat-shorthand-vs-written-out-vs-term-summary) shows why writing it out once saves arguments later.',
          'Then give it a next step with a date: when the lender’s conditions are due, and who is chasing them. The guide to [writing a next step for every deal](/playbooks/write-a-next-step-for-every-deal) covers the habit.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'In Merger, the messaging accounts you connect sit in one inbox, so the buyer’s Telegram offer and the seller’s WhatsApp chat are in the same list, and you reply to each in its own app. With your own Anthropic API key, Claude can flag “We’re at 3.1” as a possible deal. Nothing goes on the Deal Desk until you approve it, which is a good moment to ask about the financing first. Approved deals keep the conversation attached, so the buyer’s answers sit next to the offer they qualify.',
          'The questions are still yours to ask. Merger keeps the answers where you will find them at closing.',
          WORTH_KNOWING,
        ],
      },
    ],
  },
  {
    slug: 'owner-asks-what-its-worth-on-the-first-call-number-vs-range-vs-date',
    type: T.comparison,
    audience: 'Brokers, search funders and acquirers',
    title: 'The owner asks what it’s worth on the first call: a number, a range, or a date',
    description:
      'Three ways to answer an owner who asks for a ballpark before you have seen any numbers, what each one costs you later, and the reply that usually works best.',
    dek: 'Twenty minutes into a first call, or that evening on WhatsApp, the owner asks the question you knew was coming: so what do you think it’s worth? There are three ways to answer. Only one of them leaves you a good second conversation.',
    published: '2026-11-21',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'Why the question comes so early',
        blocks: [
          'For the owner, value is the whole point. He has thought about this number for years, heard what a friend sold for, and read something about multiples. He agreed to the call partly to find out what you think. Asking is reasonable.',
          'For you, it is the worst moment to answer. You have not seen a single page. You do not know how much of the business runs through him personally, whether the biggest customer is staying, or what last year looked like. Anything you say is a guess, and he will remember it as a promise.',
          'There are three common answers. Each has a cost.',
        ],
      },
      {
        heading: 'Option 1: a number on the spot',
        blocks: [
          '“From what you’ve told me, probably around two.” It feels helpful, and it keeps the conversation friendly.',
          {
            type: 'list',
            items: [
              '**What it gets you:** a warm end to the call and an owner who feels heard.',
              '**What it costs:** the number becomes his number. If the real figure comes in lower, every later offer looks like a retreat from your own word. If it comes in higher, you have told him he was underpricing it, and he will test that with other buyers.',
              '**When it can work:** almost never on a first call. If you truly know the sector and he has already shared real numbers, a number can be fine. Otherwise it is a guess with your name on it.',
            ],
          },
        ],
      },
      {
        heading: 'Option 2: a wide range on the spot',
        blocks: [
          '“Businesses like this usually sell for somewhere between three and five times earnings.” It sounds more careful than a number, and it is often true in general.',
          {
            type: 'list',
            items: [
              '**What it gets you:** a sense that you know the market, without naming a figure.',
              '**What it costs:** owners hear the top of a range. “Up to five times” becomes “five times” by the time he tells his spouse. And a range built on a market average says nothing about his business, which is the only one he cares about.',
              '**When it can work:** when he asks how buyers think about value in general, not what his business is worth. Answer the general question if that is the one he asked.',
            ],
          },
        ],
      },
      {
        heading: 'Option 3: a date, and what you need to get there',
        blocks: [
          '“I’d be guessing right now. If you can send the last three years of numbers, I’ll come back within a week of getting them with a range and how I got there.”',
          {
            type: 'list',
            items: [
              '**What it gets you:** a reason for the next conversation, a request he understands, and a promise you can keep. It also shows him how you will treat his number later: carefully, and with the working shown.',
              '**What it costs:** a slightly less satisfying end to the call. Some owners push once. Most accept it, especially when you name a date.',
              '**When it works:** nearly always on a first call, and especially when the owner has not shared any financials yet.',
            ],
          },
        ],
      },
      {
        heading: 'Side by side',
        blocks: [
          {
            type: 'list',
            items: [
              '**Anchoring risk.** A number: high. A range: medium, because he hears the top. A date: low.',
              '**What the owner learns about you.** A number: you answer quickly. A range: you know the market. A date: you do what you say, when you say.',
              '**What happens next.** A number: he holds you to it. A range: he holds you to the top of it. A date: he sends the numbers, and you have a second conversation to prepare for.',
            ],
          },
        ],
      },
      {
        heading: 'How to give the date answer well',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'Say you would be guessing',
                text: 'Plainly, without apology. Owners respect “I don’t know yet” more than a quick figure, because it tells them the eventual figure will mean something.',
              },
              {
                title: 'Name what you need to see',
                text: 'Be specific and modest. “The last three years of numbers” is clear. A twelve-item diligence list on a first call is not.',
              },
              {
                title: 'Name when you will come back',
                text: 'A real day or a real interval: “within a week of getting them”. Then keep it. The date is the part he will remember.',
              },
            ],
          },
          'Then put it in writing the same day, in the chat where you set up the call, so he has your words and you have your promise in one place.',
          {
            type: 'callout',
            title: 'The same answer, sent that evening on WhatsApp',
            text: 'Thanks for today. On your question about value: I’d be guessing right now. If you can send the last three years of numbers, I’ll come back within a week of getting them with a range and how I got there.',
          },
          'If you sent an agenda before the call, this closes the loop it opened. The guide to [sending a seller an agenda before the first call](/playbooks/send-a-seller-an-agenda-before-the-first-call) covers that step, and [writing a next step for every deal](/playbooks/write-a-next-step-for-every-deal) covers keeping the date.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'In Merger, the messaging accounts you connect sit in one inbox, so the LinkedIn thread where an owner agreed to a call and the WhatsApp chat where he asks for a ballpark are in the same list. You reply in each person’s own app. With your own Anthropic API key, Claude can flag a conversation as a possible deal, and nothing goes on the Deal Desk until you approve it. Approved deals keep the conversation attached, so the date you promised sits next to the message where you promised it.',
          'Choosing not to guess is still your call. Merger keeps the promise where you will see it.',
          WORTH_KNOWING,
        ],
      },
    ],
  },
  // ── 2026-11-22 ───────────────────────────────────────────────────────────
  {
    slug: 'marina-broker-answering-the-same-lease-question-from-three-buyers',
    type: T.useCase,
    audience: 'Marina and boatyard brokers',
    title: 'How a marina broker answers the same lease question from three buyers in three messaging apps, once',
    description:
      'An illustrative walkthrough: three buyers for a lakeside marina all ask about the lease on the water. How a broker gets one written answer from the seller and sends it to all three.',
    dek: 'Every buyer for a marina asks the same question sooner or later: what happens to the lease on the water? A walkthrough of one listing where all three asked in the same week, in three different apps.',
    published: '2026-11-22',
    readMinutes: 7,
    illustrative: true,
    sections: [
      {
        heading: 'The listing',
        blocks: [
          'Marcus is a business broker who sells marinas, boatyards and a few waterfront restaurants. His current listing is a 140-slip marina on a lake two hours from the nearest city: fuel dock, a service shop, dry storage for about sixty boats and a small ship store. The owner, Hal, has run it for thirty-one years and wants to sell before next season.',
          'Like most marinas, the business sits partly on land Hal owns and partly on water he does not. The docks stand on lake bottom leased from the state, and that lease has its own term, its own renewal process and its own rules about transferring to a new owner. Every serious buyer will ask about it. Most will ask more than once.',
          'Hal does nearly everything on WhatsApp, usually from the fuel dock. The buyers are spread out. Dana runs a regional group that owns four marinas and writes on LinkedIn. Luis owns a boat dealership on the same lake and messages on Messenger. Ari, who is putting together a small investor group to buy its first marina, prefers Signal.',
        ],
      },
      {
        heading: 'The same question, three ways',
        blocks: [
          'All three buyers have signed NDAs and received the summary. In the same week, all three ask about the lease.',
          {
            type: 'list',
            items: [
              '**Dana, on LinkedIn:** “How many years are left on the submerged land lease, and has the state ever objected to a transfer?”',
              '**Luis, on Messenger:** “Is the water part his or rented? My lender will ask.”',
              '**Ari, on Signal:** “What’s the renewal process for the dock lease and who handles it, us or Hal?”',
            ],
          },
          'It is one topic asked three ways. Dana wants years remaining and transfer history. Luis wants to know what his lender will see. Ari wants to know whose job the renewal is. A good answer covers all of it, and every buyer should get the same facts.',
        ],
      },
      {
        heading: 'Where it usually breaks',
        blocks: [
          {
            type: 'list',
            items: [
              '**Three answers instead of one.** The broker answers Dana from memory, forwards Luis’s question to Hal, and tells Ari he will find out. A week later, three buyers hold three slightly different versions of the lease.',
              '**The seller answers in pieces.** Hal sends a voice note from the dock about the renewal, then a photo of one page of the lease two days later. Neither is something a buyer can rely on.',
              '**The answer lives in the wrong chat.** The best explanation Hal gives ends up in Marcus’s WhatsApp, where no buyer can see it, and Marcus retypes it differently each time.',
              '**Nobody can say who was told what.** When Luis’s lender asks a follow-up, Marcus cannot remember whether he told Luis the lease was transferable or only that it had been transferred once before.',
            ],
          },
        ],
      },
      {
        heading: 'One answer, written once',
        blocks: [
          'Marcus decides not to answer any of the three until he has one written answer from Hal that he can send to all of them.',
          {
            type: 'steps',
            items: [
              {
                title: 'Acknowledge each buyer the same day',
                text: 'He replies to each in their own app: “Good question. I’m getting Hal’s answer in writing and will send it to you by Thursday.” Nobody waits in silence, and nobody gets a guess.',
              },
              {
                title: 'Ask the seller the combined question',
                text: 'He sends Hal one WhatsApp message with every part of the question in it: years left on the lease, how renewal works and who files it, whether the state has to approve a transfer, and whether it has ever said no.',
              },
              {
                title: 'Turn the answer into a short written note',
                text: 'Hal answers with a voice note. Marcus writes it out in five plain lines, sends it back to Hal and asks one thing: “Is this right as written?” Hal replies “Yes, that’s it” and adds the page of the lease that shows the term.',
              },
              {
                title: 'Send the same note to every buyer',
                text: 'On Thursday morning, Marcus sends the five lines, word for word, to Dana on LinkedIn, Luis on Messenger and Ari on Signal, each with the same page attached.',
              },
            ],
          },
          {
            type: 'callout',
            title: 'The note Marcus sends all three buyers',
            text: 'Here is Hal’s answer on the lake bottom lease, confirmed by him in writing. 1. The docks sit on land leased from the state. 2. The current term has eleven years left. 3. Renewal is filed by the owner of the marina at the time. 4. A transfer to a new owner needs the state’s approval. 5. It was transferred once before, when Hal bought the marina, and was approved. The page showing the term is attached. Questions on any of it, send them here.',
          },
        ],
      },
      {
        heading: 'The follow-ups',
        blocks: [
          'Each buyer comes back with one follow-up, and each follow-up is different. Dana asks how long the last transfer approval took. Luis forwards a question from his lender about whether the lease can be pledged. Ari asks for a copy of the full lease after an LOI.',
          'Marcus handles them the same way. He acknowledges each one in its own app with a day, collects them into one message to Hal, gets a written answer Hal has confirmed, and sends each buyer the answer to their question. When the lender’s question turns out to matter to Dana too, he sends her the same answer and says why.',
          'Three weeks in, every buyer has the same facts about the lease, in writing, in the chat they use. When Luis’s lender calls Marcus directly, Marcus reads him the note he sent Luis, not a version from memory.',
        ],
      },
      {
        heading: 'What made the difference',
        blocks: [
          'Nothing about the lease changed. What changed was the order of operations. Marcus acknowledged every question the same day, refused to answer from memory, got the seller to confirm one written version, and sent that exact version to everyone who asked.',
          'That habit matters most for the questions every buyer asks: leases, permits, key employees, the condition of the docks. The list of [chat replies that look like agreement and are not](/playbooks/chat-replies-that-look-like-agreement-and-are-not) covers a related trap, and [the weekly update for your seller](/playbooks/weekly-buyer-update-for-your-seller) covers keeping Hal informed while the buyers work.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'In Merger, the messaging accounts Marcus connects sit in one inbox, so Dana’s LinkedIn thread, Luis’s Messenger chat, Ari’s Signal messages and Hal’s WhatsApp sit in one list, and he replies to each in its own app. With his own Anthropic API key, Claude can flag a conversation as a possible deal; nothing goes on the Deal Desk until he approves it. Each approved deal keeps its conversations attached, so the note he sent and the replies it got sit next to the deal. NDAs go out from his own DocuSign account.',
          'Writing one answer and sending it to everyone is still Marcus’s job. Merger keeps every buyer’s copy in view.',
          WORTH_KNOWING,
        ],
      },
    ],
  },
  {
    slug: 'confirm-a-call-time-across-time-zones-in-one-message',
    type: T.guide,
    audience: 'All dealmakers',
    title: 'How to confirm a call time across time zones in one message',
    description:
      'Deals cross time zones, and “Tuesday at 10” means two different hours to two people. One message that names the day, the date, both times and the app removes the guesswork.',
    dek: 'The most common missed call in dealmaking is not a no-show. It is two people waiting an hour apart, each sure they had the time right.',
    published: '2026-11-22',
    readMinutes: 6,
    sections: [
      {
        heading: 'Why this goes wrong so often',
        blocks: [
          'A seller in Denver, a buyer in London and an advisor in Singapore can all be on the same deal, in the same week, in three different apps. Somebody writes “Tuesday at 10 works”. Somebody else replies with a thumbs up. On Tuesday, one of them is on the call alone.',
          'Nobody was careless. “Tuesday at 10” just means a different hour, and sometimes a different day, depending on who reads it. The buyer meant his 10. The seller heard hers. The thumbs up confirmed that both had read the message, not that both meant the same time.',
          'A missed first call costs more than an hour. It costs a little trust, at exactly the point where you have the least of it.',
        ],
      },
      {
        heading: 'The words that cause it',
        blocks: [
          {
            type: 'list',
            items: [
              '**“Tomorrow.”** Written at 9 PM in New York, it is already tomorrow in Tokyo. Whose tomorrow?',
              '**“Monday.”** This Monday or next Monday? Late in the week, people mean both.',
              '**“10 AM” with no zone.** The writer’s 10, the reader’s 10, or the 10 of whoever proposed it first?',
              '**“Same time as last week.”** Unless one of you changed the clocks in between. The US and Europe move their clocks on different weekends in spring and autumn, so for a week or two the usual gap is off by an hour.',
              '**“Let’s jump on a call.”** On which app? A WhatsApp call, a video link, a phone number? Two people can be on time and still not find each other.',
            ],
          },
        ],
      },
      {
        heading: 'The one-message confirmation',
        blocks: [
          'Once a time is agreed in principle, send one message that leaves nothing to interpret. It has five parts.',
          {
            type: 'steps',
            items: [
              {
                title: 'The day and the date',
                text: 'Write both: “Tuesday, December 1”. The day catches typos in the date, and the date catches the “which Tuesday” question.',
              },
              {
                title: 'Their time first',
                text: 'Lead with the time where the other person is. It shows you did the conversion and makes their answer easy: “3 PM London”.',
              },
              {
                title: 'Your time second',
                text: 'Then yours, in brackets: “(8 AM Denver)”. If either of you gets it wrong, the other one will see it straight away.',
              },
              {
                title: 'How you will meet',
                text: 'Name the app and who starts it: “I’ll call you on WhatsApp”, or “link below”. If it is a phone call, say which number.',
              },
              {
                title: 'A one-word confirm',
                text: 'Ask for a reply that means yes: “Can you confirm?” A sentence back, not a reaction. A thumbs up tells you he read it.',
              },
            ],
          },
          {
            type: 'callout',
            title: 'The message, ready to paste',
            text: 'To confirm our call: Tuesday, December 1, at 3 PM London (8 AM Denver). I’ll call you on WhatsApp. Can you confirm that works?',
          },
          'It reads as polite, not fussy. Most people are relieved when someone else does the conversion.',
        ],
      },
      {
        heading: 'When there are more than two of you',
        blocks: [
          'Group calls multiply the problem. A seller, a buyer, the buyer’s lender and two advisors might sit in four time zones and use three apps between them.',
          {
            type: 'list',
            items: [
              '**Pick one reference zone and list the others under it.** “Wednesday, December 2, 9 AM New York. That’s 2 PM London, 7 AM Denver and 10 PM Singapore.”',
              '**Send it in each person’s own chat.** Not everyone reads the group. A short direct message to each person with their own time first is worth the extra minute.',
              '**Ask each person to confirm.** One person’s “works for me” in the group confirms one person.',
              '**Say who sends the calendar link.** If two people send one, half the group ends up in the wrong one.',
            ],
          },
          'If someone is going to be on the call at 10 PM, say so and thank them. It is noticed.',
        ],
      },
      {
        heading: 'The morning of the call',
        blocks: [
          'A short reminder a few hours before the call catches most of what is left: a changed plan, a clock change nobody noticed, a link that went to the wrong person.',
          {
            type: 'callout',
            title: 'The reminder',
            text: 'Looking forward to our call at 3 PM your time today. I’ll call you on WhatsApp.',
          },
          'Send it in the same chat as the confirmation, so the agreed time is right above it. If he replies with a different time, you find out at breakfast, not at the start of the call.',
        ],
      },
      {
        heading: 'If the call gets missed anyway',
        blocks: [
          'It still happens. When it does, do not spend the message working out whose fault it was. Write within the hour, take the blame lightly whether or not it was yours, and offer two new times written the same way as before.',
          {
            type: 'callout',
            title: 'The recovery message',
            text: 'Sorry, looks like we crossed wires on the time. Could you do Wednesday, December 2, at 3 PM London (8 AM Denver), or Thursday at the same time? I’ll call you on WhatsApp.',
          },
          'Two options make it easy to say yes, and the format shows the next time will be right.',
        ],
      },
      {
        heading: 'After the call',
        blocks: [
          'The same discipline carries into the next step. When you agree to send something “by Friday”, write the day and date, and whose Friday. The guide to [writing a next step for every deal](/playbooks/write-a-next-step-for-every-deal) covers this, and [sending a seller an agenda before the first call](/playbooks/send-a-seller-an-agenda-before-the-first-call) pairs well with the confirmation above.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'In Merger, the messaging accounts you connect sit in one inbox, so the LinkedIn thread where a buyer agreed to talk and the WhatsApp chat where you confirmed the time are in the same list, and you reply to each in its own app. With your own Anthropic API key, Claude can flag a conversation as a possible deal, and nothing goes on the Deal Desk until you approve it. Approved deals keep the conversation attached, so the confirmed time sits next to the deal it belongs to.',
          'Doing the conversion is still your job. Merger keeps the confirmation where you will find it.',
          WORTH_KNOWING,
        ],
      },
    ],
  },
  // ── 2026-11-23 ───────────────────────────────────────────────────────────
  {
    slug: 'business-purchase-agreement-terms-explained',
    type: T.list,
    audience: 'Buyers, sellers and brokers',
    title: 'Eight terms in a business purchase agreement, explained in plain language',
    description:
      'Reps and warranties, disclosure schedules, indemnification, baskets, caps, escrow, survival and the non-compete: what each term in a business purchase agreement does.',
    dek: 'The letter of intent fits on two pages. The purchase agreement that follows can run to sixty. Most of the extra length is eight ideas, repeated in careful legal language. Here they are in plain English.',
    published: '2026-11-23',
    readMinutes: 7,
    illustrative: false,
    sections: [
      {
        heading: 'Why the agreement gets so long',
        blocks: [
          'A letter of intent says the price, the structure and roughly how the deal will close. The purchase agreement has a harder job. It has to say what happens if something the buyer was told turns out to be wrong after the money has changed hands.',
          'Almost every long section in a small or mid-sized business purchase agreement is an answer to that one question. Once you know the eight terms below, the document reads much faster, and you know which pages deserve your attention.',
          'This is a plain-language overview of how these terms commonly work in private company sales in the United States. Terms vary deal by deal and by state, and none of this is legal advice. Your attorney reads the real document.',
        ],
      },
      {
        heading: 'The eight terms',
        blocks: [
          {
            type: 'list',
            items: [
              '**1. Purchase price and how it is paid.** The headline number is only the start. The agreement says how much arrives at closing in cash, how much is held back, whether part is a seller note or an earnout, and how the price adjusts for working capital, cash and debt on the closing date.',
              '**2. Representations and warranties.** Statements of fact the seller makes about the business: the financial statements are accurate, the business owns its equipment, there are no lawsuits beyond the ones listed, taxes are paid. The buyer makes a shorter set, mostly that it can legally sign and pay.',
              '**3. Disclosure schedules.** The lists attached to the agreement where the seller writes down the exceptions. “There are no lawsuits, except those on Schedule 3.8.” A known problem that is disclosed is usually not a breach. This is why sellers are told to put everything on the schedules.',
              '**4. Indemnification.** The promise to pay if a representation turns out to be false, or if a listed risk comes due. It is the part of the agreement that turns a broken promise into money.',
              '**5. Basket.** A threshold the buyer’s claims must pass before the seller pays anything, so small disputes do not turn into a running argument. Some baskets work like a deductible (the seller pays only above it); others work like a tipping point (once crossed, the seller pays from the first dollar).',
              '**6. Cap.** The most the seller can owe for ordinary breaches. In middle-market deals that do not use insurance, caps are often reported at a fraction of the price, commonly around 10% or less. Fraud and certain core promises, such as owning the shares being sold, usually sit outside the cap.',
              '**7. Escrow or holdback.** Part of the price set aside at closing, held by a third party or by the buyer, so there is money to pay claims if they come. It is released to the seller on a set schedule if nothing goes wrong.',
              '**8. Survival period.** How long after closing the buyer can bring a claim on the general representations. Many deals use somewhere around 12 to 24 months, with longer periods for taxes and ownership. After it ends, most claims are closed.',
            ],
          },
        ],
      },
      {
        heading: 'How the pieces fit together',
        blocks: [
          'The terms are designed to work as a set. An illustrative example, with invented figures, makes it easier to see.',
          {
            type: 'callout',
            title: 'Illustrative math',
            text: 'A business sells for 4 million dollars. The agreement sets a basket of 1% (40,000 dollars), a cap of 10% (400,000 dollars), an escrow of 10% held for 18 months, and an 18-month survival period. Nine months after closing, the buyer finds an unpaid tax bill of 90,000 dollars that was not on the schedules. With a deductible-style basket, the seller owes 50,000 dollars, paid out of the escrow. If no other claims arrive, the rest of the escrow goes to the seller at month 18.',
          },
          'Change one term and the others move. A seller who accepts a larger escrow can sometimes negotiate a lower cap. A buyer who accepts a short survival period may ask for a smaller basket in return. That is why brokers and attorneys talk about the package, not each clause on its own.',
        ],
      },
      {
        heading: 'Two more that come up often',
        blocks: [
          {
            type: 'list',
            items: [
              '**Non-compete and non-solicit.** The seller agrees not to start or join a competing business, or to recruit away employees and customers, for a set time and area. How far these can reach depends on the state, so this is one to check locally.',
              '**Conditions to closing.** The things that must be true before anyone is obliged to close: landlord consent to the lease, key customer contracts transferred, financing in place, no major change in the business. These are where a deal that looks finished can still stall.',
            ],
          },
          'Some buyers also use representations and warranties insurance, where an insurer pays covered claims instead of the seller. It is more common in larger deals. When it is used, the escrow and cap are often much smaller.',
        ],
      },
      {
        heading: 'What to read first',
        blocks: [
          'If you are a seller, start with the disclosure schedules. They are the cheapest protection you have, and they are written from your own knowledge of the business. Anything you know and leave off is the most likely source of a claim later.',
          'If you are a buyer, start with indemnification and the cap. They tell you how much protection the rest of the document actually buys.',
          'If you are the broker, start with the conditions to closing. They tell you what has to happen between now and the closing date, and who has to do it. The [first week after an LOI is signed](/playbooks/messages-to-send-in-the-first-week-after-an-loi-is-signed) is usually when those items get assigned.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'Merger does not draft or review agreements. It keeps the conversations around a deal in one place: the messaging accounts you connect sit in one inbox, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to approve onto the Deal Desk, with the conversation attached. When a question about the schedules comes in on WhatsApp and the answer goes out on LinkedIn, both stay next to the deal they belong to.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'Seyfarth Shaw, Middle Market M&A SurveyBook (caps, baskets, escrow and survival in middle-market deals)',
        href: 'https://www.seyfarth.com/M-and-A-SurveyBook.html',
        accessed: '2026-11-23',
      },
      {
        label: 'LexisNexis Practical Guidance, Market trends: indemnification provisions in asset purchase transactions',
        href: 'https://www.lexisnexis.com/community/insights/legal/practical-guidance-journal/b/pa/posts/market-trends-indemnification-provisions-in-asset-purchase-transactions',
        accessed: '2026-11-23',
      },
    ],
  },
  {
    slug: 'asset-sale-vs-stock-sale-what-the-buyer-actually-buys',
    type: T.comparison,
    audience: 'Buyers, sellers and brokers',
    title: 'Asset sale vs stock sale: what the buyer actually buys, and why it changes the deal',
    description:
      'The two ways to buy a private business side by side: what transfers, who keeps the old liabilities, which contracts need consent, and why buyers and sellers often want different ones.',
    dek: 'Two buyers can offer the same price for the same business and still be making very different offers. One wants to buy the assets. The other wants to buy the company. Here is what that difference means.',
    published: '2026-11-23',
    readMinutes: 7,
    illustrative: false,
    sections: [
      {
        heading: 'The short version',
        blocks: [
          'In an **asset sale**, the buyer buys the things the business uses: equipment, inventory, customer lists, the name, the phone number, sometimes the lease. The seller’s company stays behind, now holding cash instead of a business, and usually keeps whatever liabilities the buyer did not agree to take.',
          'In a **stock sale** (or a sale of membership interests, for an LLC), the buyer buys the company itself. Everything inside it comes along: the assets, the contracts, the employees, the bank account, and the history, including liabilities nobody has discovered yet.',
          'Many small business sales in the United States are structured as asset sales. Larger deals, and businesses with contracts or licenses that are hard to move, more often use stock sales. This is a plain-language comparison, not tax or legal advice. The right structure depends on the entity type, the state and the numbers, and that is a conversation for the CPA and the attorney.',
        ],
      },
      {
        heading: 'Side by side',
        blocks: [
          {
            type: 'table',
            head: ['Question', 'Asset sale', 'Stock sale'],
            rows: [
              ['What the buyer gets', 'The listed assets and any liabilities it agrees to take', 'The whole company, with everything in it'],
              ['Old, unknown liabilities', 'Usually stay with the seller’s company', 'Stay inside the company the buyer now owns'],
              ['Contracts and leases', 'Each one is assigned; many need the other side’s consent', 'Usually stay in place, unless they have a change-of-control clause'],
              ['Licenses and permits', 'Often have to be reissued in the buyer’s name', 'Often carry over with the company'],
              ['Employees', 'Typically hired fresh by the buyer', 'Stay employed by the same company'],
              ['Buyer’s tax position', 'Can often depreciate assets from the new, higher price', 'Inherits the company’s existing tax basis'],
              ['Seller’s tax position', 'Can mean more ordinary income, and a second layer of tax for a C corporation', 'Often taxed as a capital gain on the shares'],
            ],
          },
        ],
      },
      {
        heading: 'Why buyers often prefer an asset sale',
        blocks: [
          'The first reason is risk. When a buyer picks the assets, it can leave behind the lawsuit from three years ago, the unpaid sales tax, or the warranty claims on work done before closing. Those stay with the seller’s old company.',
          'The second reason is tax. When a buyer purchases assets, the price is allocated across them, and the buyer can often depreciate or amortize them from that new value. That lowers the buyer’s taxable income in the years after closing. In the United States both sides report how the price was split across asset classes, on IRS Form 8594, so the allocation is usually negotiated in the agreement.',
        ],
      },
      {
        heading: 'Why sellers often prefer a stock sale',
        blocks: [
          'For the seller, a stock sale is cleaner. The company leaves with its history, and the seller is not left holding an empty entity to wind down.',
          'Tax can also point the other way. Gain on shares held for more than a year is often taxed as a long-term capital gain. In an asset sale, part of the price can be taxed as ordinary income (for example, gain on equipment that has already been depreciated). For a C corporation the difference can be larger, because the company pays tax on the asset sale and the owner pays again when the money comes out. S corporations and LLCs work differently, which is one more reason the entity type matters before anyone picks a structure.',
        ],
      },
      {
        heading: 'How the gap usually gets closed',
        blocks: [
          'Because buyer and seller often start on opposite sides, the structure turns into part of the price negotiation.',
          {
            type: 'list',
            items: [
              '**Price.** A seller who accepts an asset sale may ask for a higher price to cover the extra tax. A buyer who accepts a stock sale may offer less to cover the extra risk.',
              '**Protection in the agreement.** In a stock sale, buyers lean harder on representations, indemnification and escrow, because the old liabilities come with the company. The terms are explained in [eight terms in a business purchase agreement](/playbooks/business-purchase-agreement-terms-explained).',
              '**Hybrid elections.** In some cases a stock purchase can be treated as an asset purchase for tax purposes through specific elections. These have strict conditions and are squarely a question for the CPA.',
              '**Practical constraints.** If the business depends on a government contract, a hard-to-reissue license or a lease the landlord will not assign, a stock sale may be the only practical route, whatever the tax picture.',
            ],
          },
        ],
      },
      {
        heading: 'Questions to settle before the LOI',
        blocks: [
          'Structure is much easier to agree before a price is on paper than after. A broker or buyer who asks these early saves weeks later:',
          {
            type: 'list',
            items: [
              'What kind of entity is the business: C corporation, S corporation or LLC?',
              'Which contracts, leases and licenses would need consent in an asset sale, and how likely is each one?',
              'Are there known liabilities either side would want to leave behind?',
              'Have the seller’s CPA and the buyer’s CPA each run the numbers on both structures?',
            ],
          },
          'Then write the structure into the letter of intent, so the price and the structure are agreed together.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'Questions like these tend to arrive in pieces: the entity type in a WhatsApp reply, the landlord’s view on LinkedIn, the CPA’s note in Slack. In Merger, the messaging accounts you connect sit in one inbox, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to approve onto the Deal Desk, with the conversation attached. The answers stay with the deal they belong to.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'IRS, About Form 8594, Asset Acquisition Statement under Section 1060',
        href: 'https://www.irs.gov/forms-pubs/about-form-8594',
        accessed: '2026-11-23',
      },
      {
        label: 'The Hartford, What are you selling? Assets or stocks?',
        href: 'https://www.thehartford.com/business-insurance/strategy/sell-a-business/asset-sale-vs-stock-sale',
        accessed: '2026-11-23',
      },
      {
        label: 'Carta, Asset sale vs. stock sale',
        href: 'https://carta.com/learn/startups/exit-strategies/mergers-acquisitions/asset-sale-vs-stock-sale/',
        accessed: '2026-11-23',
      },
    ],
  },
  // ── 2026-11-24 ───────────────────────────────────────────────────────────
  {
    slug: 'quality-of-earnings-review-walkthrough-for-a-small-business-sale',
    type: T.useCase,
    audience: 'Business buyers, sellers and brokers',
    title: 'How a quality of earnings review changes a small business sale: an illustrative walkthrough',
    description:
      'An illustrative walkthrough of a quality of earnings review on a commercial cleaning company: what the accountants test, which add-backs hold up, and how the price moves.',
    dek: 'The listing said adjusted EBITDA of 850,000 dollars. The buyer’s accountants spent five weeks finding out how much of that was real. A walkthrough of what they checked and what happened to the deal.',
    published: '2026-11-24',
    readMinutes: 7,
    illustrative: true,
    sections: [
      {
        heading: 'The deal',
        blocks: [
          'Nadia spent twelve years running operations for a facilities company before deciding to buy a business of her own. After eight months of looking she signed a letter of intent for a commercial cleaning company: about 120 employees, offices and clinics as customers, and a founder, Glen, who wanted to retire.',
          'The broker’s memo showed adjusted EBITDA of 850,000 dollars and an asking price of 3.4 million dollars, or four times that figure. Nadia’s offer matched the price, subject to diligence and financing. She planned to borrow most of it through an SBA-backed loan.',
          'That loan made one step non-negotiable. Under the SBA rules for loans approved from October 1, 2026, a business acquisition with a purchase price of 3 million dollars or more (not counting owner-occupied real estate) needs a quality of earnings report. Her lender asked for it in the first week.',
        ],
      },
      {
        heading: 'What a quality of earnings review is',
        blocks: [
          'A quality of earnings review, usually called a QoE, is an accounting review commissioned by the buyer (sometimes by the seller, before going to market). It is not an audit. The accountants do not sign off on every number. They test one question: are the earnings the price is based on real, and will they repeat under a new owner?',
          'In practice that means four kinds of work: tying the profit and loss statement to bank deposits and tax returns, testing each add-back the seller claims, looking at revenue by customer and by month, and working out a normal level of working capital for the business.',
        ],
      },
      {
        heading: 'The add-backs',
        blocks: [
          'Most of the gap between a small company’s reported profit and its “adjusted EBITDA” is add-backs: costs the seller says a new owner will not have. The broker’s memo listed five. The accountants tested each one.',
          {
            type: 'list',
            items: [
              '**Glen’s salary above a market wage (accepted).** Glen paid himself well above what a general manager would cost. The accountants added back the difference, not the whole salary, because someone still has to run the company.',
              '**A one-time legal settlement (accepted).** A 40,000-dollar payment to settle a contract dispute. Documented, not repeated in prior years, so it stayed.',
              '**Glen’s daughter on payroll (partly rejected).** The memo added back her full salary. She worked about twenty hours a week on scheduling, and that work would need to be done after the sale. Only the part above a market wage for that role survived.',
              '**Personal vehicle and phone (accepted).** Small, documented, and clearly personal.',
              '**“Non-recurring” equipment repairs (rejected).** Floor machines break every year. Three years of repair bills showed a similar amount each year, so the accountants treated it as a normal cost of running the business.',
            ],
          },
        ],
      },
      {
        heading: 'What else turned up',
        blocks: [
          'Two findings had nothing to do with add-backs, and both mattered more than any single one of them.',
          'First, customer concentration. The largest customer, a medical group, was about 22% of revenue, and its contract came up for renewal four months after the planned closing date. Nothing was wrong with the relationship, but a buyer paying four times earnings wanted to know those earnings would still be there in month five.',
          'Second, a contract that had already ended. A school district customer had not renewed in June. Its revenue was still in the trailing twelve months the memo used, but it would not be in the next twelve. The accountants showed the earnings both with and without it.',
        ],
      },
      {
        heading: 'How the number moved',
        blocks: [
          {
            type: 'callout',
            title: 'Illustrative math',
            text: 'Adjusted EBITDA in the memo: 850,000 dollars. After the QoE: the daughter’s salary add-back cut by 35,000, the repairs add-back removed (30,000), and the lost school contract taken out (25,000). Adjusted EBITDA: 760,000 dollars. At the same four times multiple, that supports about 3.04 million dollars, not 3.4 million.',
          },
          'The lender sized the loan on the lower figure too, because SBA lenders now have to measure cash flow on historical earnings rather than projections.',
        ],
      },
      {
        heading: 'The renegotiation',
        blocks: [
          'Nadia did not walk away, and she did not simply cut her offer to the new number. Her broker and Glen’s broker went through the report line by line. Glen accepted the repairs and the school contract. He pushed back on the daughter’s role, and the two sides split the difference.',
          'The concentration risk was handled with structure rather than price. The agreed deal was 3.1 million dollars: 2.9 million at closing and up to 200,000 dollars as an earnout, paid if the medical group renewed on similar terms within six months. Glen also agreed to stay on as a consultant for a year, mostly to help with that renewal.',
          'Findings like these are why many experienced sellers commission their own QoE before going to market, so they find the weak add-backs first. If you are new to the terms that come next, the [eight terms in a business purchase agreement](/playbooks/business-purchase-agreement-terms-explained) explain where findings like these end up in the final document.',
        ],
      },
      {
        heading: 'What to take from it',
        blocks: [
          {
            type: 'list',
            items: [
              'An add-back has to survive one question: will a new owner really not have this cost? Salary above market usually survives. Recurring costs called one-time usually do not.',
              'Trailing twelve months can include revenue that is already gone. Ask what changed since the period ended.',
              'Customer concentration is often handled with an earnout or a seller consulting period rather than a lower price.',
              'Sellers who run their own QoE before listing have fewer surprises in diligence.',
            ],
          },
          'This is an illustrative composite, not advice for a specific deal. The accountants, the lender and the attorneys on a real deal decide what applies.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'A QoE produces dozens of questions, and they rarely arrive in one place: the accountants on Slack, the seller on WhatsApp, the broker on LinkedIn. In Merger, the messaging accounts you connect sit in one inbox, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to approve onto the Deal Desk, with the conversation attached, so the answers stay next to the deal they belong to.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'Starfield & Smith, Change of ownership transactions under SOP 50 10 8.1 (QoE threshold, historical cash flow, effective October 1, 2026)',
        href: 'https://starfieldsmith.com/2026/09/best-practices-change-of-ownership-transactions-under-sop-50-10-8-1-what-sba-lenders-need-to-know/',
        accessed: '2026-11-24',
      },
      {
        label: 'Investopedia, Quality of earnings',
        href: 'https://www.investopedia.com/terms/q/qualityofearnings.asp',
        accessed: '2026-11-24',
      },
    ],
  },
  {
    slug: 'how-an-sba-7a-loan-business-acquisition-works',
    type: T.guide,
    audience: 'Business buyers, sellers and brokers',
    title: 'How an SBA 7(a) loan business acquisition works, step by step',
    description:
      'How buying a small business with an SBA 7(a) loan works: the equity injection, seller notes, debt service coverage, the documents a lender asks for, and the rules from October 2026.',
    dek: 'Many small business purchases in the United States are financed with a loan partly guaranteed by the Small Business Administration. Here is how one moves from a signed LOI to closing, and what changed in the rules this fall.',
    published: '2026-11-24',
    readMinutes: 8,
    illustrative: false,
    sections: [
      {
        heading: 'What the SBA actually does',
        blocks: [
          'The SBA does not usually lend the money. A bank or other approved lender makes the loan, and the SBA guarantees a large part of it. If the borrower defaults, the guarantee covers much of the lender’s loss. That guarantee is why banks will lend against a small company’s cash flow, with less collateral than a conventional loan would need.',
          'The program used most often for buying a business is 7(a). Loans can go up to 5 million dollars. In exchange for the guarantee, the lender has to follow the SBA’s rulebook, the Standard Operating Procedure, which sets how much the buyer must put in, how cash flow is measured and which documents are needed.',
          'The rules below follow SOP 50 10 8.1, which applies to SBA loans approved on or after October 1, 2026. Lenders can add their own requirements on top, and the rules do change, so treat this as an overview and check the details with the lender. None of it is financial or legal advice.',
        ],
      },
      {
        heading: 'The steps',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: '1. Sign the LOI with financing as a condition',
                text: 'The letter of intent sets the price and structure and usually says the deal depends on the buyer getting financing. Many buyers talk to an SBA lender before signing, so the structure in the LOI is one the lender can work with.',
              },
              {
                title: '2. Send the lender the package',
                text: 'Typically three years of business tax returns and financial statements, a recent interim profit and loss and balance sheet, the buyer’s personal financial statement and tax returns, a résumé showing relevant management experience, and the LOI.',
              },
              {
                title: '3. The lender tests the cash flow',
                text: 'The question is whether the business’s past earnings cover the new loan payments with room to spare. Under the current rules the lender has to use historical earnings, from the last fiscal year or a two-year average, not projections.',
              },
              {
                title: '4. Valuation and, for larger deals, a QoE',
                text: 'A business valuation is now required on every change of ownership. If the price, not counting owner-occupied real estate, is 3 million dollars or more, a quality of earnings report is required too.',
              },
              {
                title: '5. Approval, then closing documents',
                text: 'Once the lender approves the loan, the attorneys finish the purchase agreement, the lender prepares its own closing documents, and the parties line up the lease assignment, licenses and any landlord consents.',
              },
              {
                title: '6. Close and fund',
                text: 'The buyer’s equity and the loan proceeds pay the seller, the lender takes its security, and any seller note is signed with its standby terms. Diligence findings may have changed the price along the way.',
              },
            ],
          },
        ],
      },
      {
        heading: 'The equity injection',
        blocks: [
          'The buyer has to put real money into the deal. For a first acquisition, the minimum equity injection is 10% of the total project cost, and under the current rules it cannot be reduced. Lenders can ask for more.',
          'Part of that 10% can come from a seller note, but only if the note is on full standby (the seller receives no payments on it for the time the standby terms require) and only up to half of the required injection. Other limited sources, such as minority investors, fall under the same cap.',
          'Buyers who already own a business in the same industry, and partial buyouts where an existing owner stays, have their own categories with more flexibility. They are worth asking a lender about directly.',
        ],
      },
      {
        heading: 'Illustrative math',
        blocks: [
          {
            type: 'callout',
            title: 'Illustrative math',
            text: 'A business sells for 2 million dollars, and closing costs and working capital bring the total project to 2.1 million. The minimum equity injection is 10%, or 210,000 dollars. Up to half of it, 105,000 dollars, could come from a seller note on full standby, so the buyer brings at least 105,000 dollars in cash. The SBA loan covers the remaining 1.89 million. At an illustrative 10% rate over ten years, payments come to roughly 300,000 dollars a year.',
          },
          'Now the cash flow test. Lenders commonly look for a debt service coverage ratio of at least 1.25, which means the business’s historical cash flow, after paying the new owner a reasonable salary, should be at least 1.25 times the yearly debt payments. In this example that is roughly 375,000 dollars a year. If the business earned less than that last year, the loan is smaller, the price comes down, or the buyer brings more equity.',
        ],
      },
      {
        heading: 'What changed on October 1, 2026',
        blocks: [
          {
            type: 'list',
            items: [
              '**Historical earnings only.** Cash flow coverage uses past results, not the buyer’s forecast.',
              '**Valuations on every deal,** and a quality of earnings report from 3 million dollars.',
              '**Four categories of change of ownership,** each with its own equity and coverage rules: first acquisitions, expansions by existing owners in the same industry, owner buyouts and employee ownership.',
              '**Seller consulting up to 24 months,** up from 12, so a seller can stay on to help with the transition for longer.',
              '**No 7(a) Small loans for acquisitions,** whatever the size of the deal.',
            ],
          },
        ],
      },
      {
        heading: 'What it means for sellers and brokers',
        blocks: [
          'For a seller, an SBA buyer is often the most likely buyer for a business in the low millions. That buyer’s lender will test the same numbers the broker put in the memo, using last year’s results. Clean books and documented add-backs make the loan, and so the sale, easier.',
          'For a broker, it helps to ask early whether the buyer is financing through the SBA, whether they have the cash for the equity injection, and whether the seller would accept a standby note. Those three answers shape the deal more than the headline price. The choice between buying assets or shares matters here too; see [asset sale vs stock sale](/playbooks/asset-sale-vs-stock-sale-what-the-buyer-actually-buys).',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'An SBA deal adds a lender, an appraiser and often a QoE firm to the conversation, each asking for documents in a different place. In Merger, the messaging accounts you connect sit in one inbox, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to approve onto the Deal Desk, with the conversation attached. The lender’s list and the seller’s answers stay with the deal.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'U.S. Small Business Administration, 7(a) loans',
        href: 'https://www.sba.gov/funding-programs/loans/7a-loans',
        accessed: '2026-11-24',
      },
      {
        label: 'Starfield & Smith, Best practices: change of ownership transactions under SOP 50 10 8.1',
        href: 'https://starfieldsmith.com/2026/09/best-practices-change-of-ownership-transactions-under-sop-50-10-8-1-what-sba-lenders-need-to-know/',
        accessed: '2026-11-24',
      },
      {
        label: 'Live Oak Bank, Navigating the SBA’s SOP 50 10 8',
        href: 'https://www.liveoak.bank/blog/navigating-the-sbas-new-sop-50-10-8',
        accessed: '2026-11-24',
      },
      {
        label: 'BizBuySell, Eligibility requirements for an SBA business acquisition loan',
        href: 'https://www.bizbuysell.com/finance-center/yoursba/top-5-requirements/',
        accessed: '2026-11-24',
      },
    ],
  },
  // ── 2026-11-25 ───────────────────────────────────────────────────────────
  {
    slug: 'business-broker-engagement-agreement-terms-explained',
    type: T.list,
    audience: 'Business owners, brokers and M&A advisors',
    title: 'Nine terms in a business broker engagement agreement, explained in plain language',
    description:
      'Exclusivity, term length, the success fee, minimum fees, retainers, the tail, buyer exclusions, expenses and termination: what each term in a broker agreement does.',
    dek: 'Before a business is listed, the owner signs an agreement with the broker. It is usually a few pages long, and it decides who gets paid, how much, and for how long after the agreement ends. Here are the nine terms that matter.',
    published: '2026-11-25',
    readMinutes: 7,
    illustrative: false,
    sections: [
      {
        heading: 'Why this document matters more than it looks',
        blocks: [
          'Owners tend to read a broker agreement for one number, the fee. The other clauses get a skim. But most disputes between owners and brokers are not about the percentage. They are about timing: whether a buyer counts as the broker’s buyer, whether the agreement had ended, and what happens if the owner sells to someone after letting the broker go.',
          'Business brokers usually work on smaller companies, and M&A advisors or investment bankers on larger ones. Their engagement letters look different, but they are built from the same parts. The terms below are a plain-language overview of how these agreements commonly work in the United States. Wording, practice and licensing rules vary by state and by firm, and none of this is legal advice. Read the actual agreement with your attorney before you sign it.',
        ],
      },
      {
        heading: 'The nine terms',
        blocks: [
          {
            type: 'list',
            items: [
              '**1. Exclusivity.** Most brokers ask for the exclusive right to sell the business for the length of the agreement. That usually means the broker is paid if the business sells during the term, even if the owner finds the buyer. Some agreements carve out buyers the owner already knew (see term 7).',
              '**2. Term length.** How long the engagement runs. Six to twelve months is a common range for small business listings, and a twelve-month term is common because a typical sale takes most of a year. Look for whether it renews on its own or simply ends.',
              '**3. Success fee.** The fee paid when the deal closes, usually a percentage of the price. For small business sales, fees commonly run around 10% to 15% on smaller deals and tend to fall as a percentage as deals get larger. Advisors on larger deals often use a sliding scale, with a lower percentage on each additional slice of the price.',
              '**4. Minimum fee.** A floor under the success fee, so a low sale price still pays the broker something worth the work. On smaller deals the minimum can be the number that actually applies, so it is worth reading next to the percentage.',
              '**5. Retainer or upfront fee.** Some brokers and most M&A advisors charge a fee at signing or a monthly fee while the business is marketed. Others work only on success. When there is a retainer, ask whether it is credited against the success fee at closing.',
              '**6. The tail.** A period after the agreement ends during which the broker is still owed a fee if the business sells to a buyer the broker introduced or worked with. In advisor engagements a tail of 12 to 24 months is common. The definition of which buyers count is the part to read slowly.',
              '**7. Buyer exclusions.** A list of people the owner already knew before the engagement (a competitor who asked last year, a key employee) who are excluded from the fee or carry a lower one. If you have names in mind, put them in the agreement before you sign, not after.',
              '**8. Expenses.** Who pays for valuation work, marketing, listing sites and data rooms. Many business brokers absorb these costs; advisors on larger deals more often pass some through. Agreements usually say whether expenses need the owner’s approval first.',
              '**9. Termination.** How either side can end the agreement early, how much notice is needed, and what survives: typically the tail and any fees already earned. An owner who ends the agreement in month four may still owe a fee on a buyer from month three.',
            ],
          },
        ],
      },
      {
        heading: 'How the fee, the minimum and the tail fit together',
        blocks: [
          'These three terms only make sense as a set. An illustrative example, with invented figures, shows why.',
          {
            type: 'callout',
            title: 'Illustrative math',
            text: 'An owner signs a twelve-month exclusive agreement with a 10% success fee, a minimum fee of 60,000 dollars and a twelve-month tail. In month nine a buyer the broker introduced makes an offer that the owner turns down. The agreement ends in month twelve and the owner does not renew. In month sixteen the same buyer comes back and the business sells for 500,000 dollars. Because the buyer was introduced during the term and the sale closed inside the tail, the broker is owed a fee. At 10% that would be 50,000 dollars, so the 60,000 dollar minimum applies.',
          },
          'Change one term and the outcome moves. With a six-month tail, nothing would be owed. With an exclusion for that buyer, nothing would be owed either. With no minimum, the fee would be 50,000 dollars. That is why brokers and owners negotiate these clauses together rather than one at a time.',
        ],
      },
      {
        heading: 'Questions worth asking before you sign',
        blocks: [
          {
            type: 'list',
            items: [
              '**Which buyers trigger the tail?** Anyone the broker spoke to, anyone who signed an NDA, or only buyers who received the full memo or made an offer? Narrower is better for the owner, and the broker should be willing to send a list at the end of the term.',
              '**What counts as the price?** Is the fee calculated on cash at closing only, or also on a seller note, an earnout, real estate sold alongside the business, or consulting fees paid to the owner?',
              '**When is the fee paid?** Usually at closing, out of the proceeds. If part of the price arrives later, does the fee on that part also wait?',
              '**What happens if the owner pulls the business off the market?** Some agreements charge a fee or reimburse expenses if the owner withdraws.',
              '**Who is the broker’s client?** The owner should be. If the broker also takes fees from buyers, the agreement should say so.',
            ],
          },
        ],
      },
      {
        heading: 'What brokers usually want, and why',
        blocks: [
          'Seen from the broker’s side, most of these terms answer one risk: doing months of work and then being cut out of the deal. Exclusivity protects against the owner shopping the business through three brokers at once. The tail protects against an owner ending the agreement and closing with the broker’s buyer a week later. The minimum fee protects against a deal that closes far below the asking price after the same amount of work.',
          'None of that makes the terms unfair. It makes them negotiable. A broker confident in the process will often agree to a shorter tail tied to a written buyer list, a clear exclusions schedule and a retainer that is credited at closing. Those changes cost the broker little and protect the owner a lot.',
          'Once the agreement is signed, the rest of the sale has its own paperwork. For the documents that come later, see [the eight terms in a business purchase agreement](/playbooks/business-purchase-agreement-terms-explained).',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'A tail clause depends on a record of which buyers the broker introduced and when. That record usually lives in chats: an intro on LinkedIn, follow-ups on WhatsApp, a site visit arranged on Telegram. In Merger, the messaging accounts you connect sit in one inbox, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to approve onto the Deal Desk, with the conversation attached, and introductions are saved to the Rolodex linked to the message they came from.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'BizBuySell, Business broker contract terms (engagement period, exclusivity, minimum fee, tail period)',
        href: 'https://www.bizbuysell.com/learning-center/article/business-broker-contract-terms/',
        accessed: '2026-11-25',
      },
      {
        label: 'Corporate Finance Institute, Fee tail (success fees, retainers, tail periods of 12 to 24 months)',
        href: 'https://corporatefinanceinstitute.com/resources/wealth-management/fee-tail/',
        accessed: '2026-11-25',
      },
      {
        label: 'investors.club, Business broker fees in 2026 (typical rates and minimums)',
        href: 'https://investors.club/how-much-do-business-brokers-charge/',
        accessed: '2026-11-25',
      },
    ],
  },
  {
    slug: 'seller-note-vs-earnout-how-each-pays-the-seller',
    type: T.comparison,
    audience: 'Buyers, sellers and brokers',
    title: 'Seller note vs earnout: two ways to pay part of the price later, side by side',
    description:
      'A seller note is a loan with a schedule. An earnout is a payment that depends on results. How each works, who carries the risk, and why a deal might use one, the other or both.',
    dek: 'When a buyer cannot or will not pay the full price at closing, the gap usually gets filled one of two ways. Both mean the seller waits for money. Only one of them is guaranteed to arrive.',
    published: '2026-11-25',
    readMinutes: 7,
    illustrative: false,
    sections: [
      {
        heading: 'The short version',
        blocks: [
          'A **seller note** is a loan from the seller to the buyer. The seller accepts part of the price as a promissory note and the buyer pays it back over time, with interest, on a fixed schedule. The amount owed is set on the day of closing.',
          'An **earnout** is a contingent payment. The buyer agrees to pay more later only if the business hits agreed targets after closing, such as revenue, gross profit or EBITDA over a set period. If the targets are missed, that part of the price is never paid.',
          'Both defer part of the price. The difference is who carries the risk of how the business performs. With a seller note, the buyer owes the money either way. With an earnout, the seller only gets paid if the business delivers.',
          'This is a plain-language comparison of how these tools commonly work in private company sales in the United States. Terms vary deal by deal, tax treatment depends on the details, and none of this is legal, tax or investment advice.',
        ],
      },
      {
        heading: 'Side by side',
        blocks: [
          {
            type: 'table',
            head: ['', 'Seller note', 'Earnout'],
            rows: [
              ['What it is', 'A loan from the seller, repaid on a schedule', 'Extra price paid only if targets are met'],
              ['Amount', 'Fixed at closing', 'Depends on results, up to an agreed maximum'],
              ['Typical terms', 'Interest commonly around 6% to 10%, repaid over roughly three to seven years', 'Measured over a set period, most often one to two years in larger private deals'],
              ['Main risk for the seller', 'The buyer cannot pay', 'The targets are missed, or measured differently than expected'],
              ['Main risk for the buyer', 'A fixed debt even if the business struggles', 'Disputes over how results were measured'],
              ['Why it gets used', 'Fills a financing gap; shows the seller believes in the business', 'Bridges a disagreement about what the business is worth'],
            ],
          },
        ],
      },
      {
        heading: 'How a seller note works',
        blocks: [
          'Seller notes are especially common in small business sales, where bank financing and the buyer’s cash do not quite reach the agreed price. Most carry interest, often tied to the prime rate plus a few points, and most run three to seven years, though shorter and longer notes exist.',
          'The note is usually subordinated to the bank loan, which means the bank gets paid first if things go wrong. When the purchase is financed with an SBA loan, the lender may require part or all of the note to be on standby, with no payments to the seller for a set period. The seller is, in effect, the last lender in line.',
          'For a buyer, a seller note is cheaper and more flexible than most other money, and it keeps the seller interested in a smooth handover. For a seller, it can mean a higher headline price, but it is credit risk. The note is only as good as the business’s ability to pay it.',
        ],
      },
      {
        heading: 'How an earnout works',
        blocks: [
          'Earnouts usually show up when buyer and seller disagree about the future. The seller says next year will be the best yet. The buyer is willing to pay for that year, but only after it happens. The earnout is the compromise.',
          'In the larger private deals tracked in SRS Acquiom’s 2026 deal terms study, earnouts appeared in about a quarter of deals, and the median earnout was worth about a third of the closing payment if fully earned. The most common measurement period was one to two years.',
          'The hard part is the definition. Revenue is easier to measure than profit, because profit depends on costs the buyer now controls. Agreements spell out the accounting rules, what happens if the buyer changes the business, and how disputes get settled. Sellers who stay on to run the business often care most about how much control they keep during the earnout period.',
        ],
      },
      {
        heading: 'One deal, both tools',
        blocks: [
          'Many deals use both. An illustrative example, with invented figures:',
          {
            type: 'callout',
            title: 'Illustrative math',
            text: 'A business sells for 3 million dollars. The buyer pays 2.4 million at closing from a bank loan and their own cash. The seller takes a 300,000 dollar note at an illustrative 8% over five years, so the buyer owes roughly 6,000 dollars a month regardless of results. The last 300,000 dollars is an earnout, paid in full if revenue grows 10% in the first two years and in part if it grows less. If the business has a hard year, the seller still collects on the note, but may receive little or nothing of the earnout.',
          },
          'Read that way, the offer is really three numbers: 2.4 million dollars that is close to certain, 300,000 dollars that depends on the buyer staying solvent, and 300,000 dollars that depends on the business growing. The same 3 million dollar headline can hide very different amounts of risk.',
        ],
      },
      {
        heading: 'Which one fits',
        blocks: [
          {
            type: 'list',
            items: [
              '**A financing gap, with agreement on value.** A seller note is the usual answer. Both sides agree what the business is worth; the buyer just cannot fund all of it at closing.',
              '**A disagreement about value.** An earnout lets each side keep its view and let the results decide.',
              '**A seller who wants certainty.** A note, ideally with a personal guarantee or security, and a shorter term. Earnouts suit sellers who are confident and will stay involved.',
              '**A buyer worried about the first year.** An earnout shifts some of that risk back to the seller. A note does not.',
            ],
          },
          'For more on each term on its own, see [the eight terms in a business purchase agreement](/playbooks/business-purchase-agreement-terms-explained) and [how an SBA 7(a) acquisition works](/playbooks/how-an-sba-7a-loan-business-acquisition-works), which covers standby seller notes.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'Notes and earnouts tend to get negotiated in pieces, a rate on WhatsApp, a target on a call, a revised split on LinkedIn. In Merger, the messaging accounts you connect sit in one inbox, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to approve onto the Deal Desk, with the conversation attached, so the terms you discussed stay next to the deal.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'Website Closers, Seller notes and earn-outs (seller note rates and terms, how earnouts pay)',
        href: 'https://www.websiteclosers.com/seller-notes-and-earn-outs/',
        accessed: '2026-11-25',
      },
      {
        label: 'Fasken, Private M&A deal trends to watch: key takeaways from SRS Acquiom’s 2026 study (earnout frequency, size and length)',
        href: 'https://www.fasken.com/en/knowledge/2026/05/private-ma-deal-trends-to-watch-key-takeaways-from-srs-acquioms-2026-study',
        accessed: '2026-11-25',
      },
      {
        label: 'Investopedia, Earnout: definition and how it works',
        href: 'https://www.investopedia.com/terms/e/earnout.asp',
        accessed: '2026-11-25',
      },
    ],
  },
  // ── 2026-11-26 ───────────────────────────────────────────────────────────
  {
    slug: 'pre-ipo-secondary-trade-walkthrough-rofr-transfer-approval-and-settlement',
    type: T.useCase,
    audience: 'Pre-IPO secondaries',
    title: 'How a pre-IPO secondary trade settles: an illustrative walkthrough of ROFR, transfer approval and closing',
    description:
      'An illustrative walkthrough of a private company share sale after the price is agreed: the transfer notice, the right of first refusal, company approval, escrow and the cap table update.',
    dek: 'The buyer and seller agreed a price on a Tuesday. The shares moved seven weeks later. A walkthrough of everything that happens in between, and why the company gets a say.',
    published: '2026-11-26',
    readMinutes: 7,
    illustrative: true,
    sections: [
      {
        heading: 'The trade',
        blocks: [
          'Rafael was an early engineer at a late-stage logistics software company, here called Company K. He left two years ago with vested common stock and now wants to sell part of it. Mei runs a two-person secondaries desk. She found him a buyer, a family office that wants exposure to Company K before any IPO.',
          'After a week of back and forth, the two sides agree on a price per share and a number of shares. Rafael thinks the hard part is over. Mei knows it has barely started. In a public company, a trade settles in a day. In a private company, the shares belong to a company that usually has the right to block, delay or take over the sale.',
          'What follows is a common sequence for a sale of common stock in a venture-backed company. Every company’s documents are different, so the order and timing below are typical, not universal. None of it is legal or tax advice.',
        ],
      },
      {
        heading: 'Step 1: read the stock documents before anything is signed',
        blocks: [
          'Mei’s first request is for Rafael’s paperwork: the stock option or purchase agreements, any stockholder agreements he signed, and the company’s bylaws if he has them. These documents decide whether the trade can happen at all.',
          {
            type: 'list',
            items: [
              '**Transfer restrictions.** Many private companies require board approval for any transfer, and some prohibit sales outside company-run programs.',
              '**Right of first refusal (ROFR).** The company, and sometimes its major investors, can buy the shares at the same price and terms the outside buyer agreed to.',
              '**Co-sale rights.** Some investors can join a sale and sell part of their own shares to the same buyer.',
              '**Vesting and share class.** Only vested shares can be sold, and the buyer needs to know whether they are common or preferred.',
            ],
          },
          'Company K’s documents allow transfers with board approval and give the company a 30-day ROFR once it receives a complete transfer notice. That 30 days is a common window, though some companies set longer ones.',
        ],
      },
      {
        heading: 'Step 2: sign a purchase agreement that depends on the company',
        blocks: [
          'Rafael and the buyer sign a share purchase agreement with the agreed price, number of shares and a closing that is conditional on the company waiving its ROFR and approving the transfer. If the company exercises its right, the agreement usually falls away and the company buys instead.',
          'The buyer also confirms it can meet the company’s conditions. Some companies only approve buyers who are accredited investors, refuse competitors, or limit how many new holders they add to the cap table.',
        ],
      },
      {
        heading: 'Step 3: the transfer notice starts the clock',
        blocks: [
          'Rafael, with Mei’s help, sends Company K a transfer notice: who the buyer is, how many shares, the price and the other terms. The ROFR period usually starts only when the company considers the notice complete, so a missing signature or an unclear term can quietly reset the clock.',
          'Mei asks the company’s stock administrator to confirm in writing the date the notice was received as complete. That date drives everything after it.',
        ],
      },
      {
        heading: 'Step 4: the company decides',
        blocks: [
          'During the ROFR window, Company K has three common choices: waive the right and let the trade go ahead, exercise it and buy the shares itself at the same price, or assign the right to an existing investor who buys instead.',
          'A company may exercise because it wants to control who holds its stock, or because it thinks the price is low. The seller usually still gets the agreed price. The outside buyer is the one who loses the trade, which is why buyers and brokers watch ROFR exercise closely.',
          'Company K waives. Its board also approves the transfer, subject to the buyer signing joinders to the existing stockholder agreements, so the new holder is bound by the same restrictions Rafael was.',
        ],
      },
      {
        heading: 'Step 5: escrow, documents and the cap table',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'Funds into escrow',
                text: 'The buyer wires the purchase price to an escrow agent rather than straight to Rafael, so neither side has to trust the other with cash or shares first.',
              },
              {
                title: 'Transfer documents',
                text: 'Rafael signs a stock power or the company’s transfer form, the buyer signs the joinders, and both sides deliver whatever else the company asks for.',
              },
              {
                title: 'The company records the transfer',
                text: 'Company K updates its stock ledger, often on its cap table platform, and issues the shares to the buyer. Until this happens, the buyer does not legally hold the shares.',
              },
              {
                title: 'Release',
                text: 'Once the transfer is recorded, the escrow agent releases the money to Rafael, less any fees the agreement says are paid out of the proceeds.',
              },
            ],
          },
          'From agreed price to release, Rafael’s trade took about seven weeks. Thirty to ninety days is a common range for private company transfers, depending on how fast the company responds and how complete the paperwork is.',
        ],
      },
      {
        heading: 'Where these trades usually slow down',
        blocks: [
          {
            type: 'list',
            items: [
              '**An incomplete notice.** The ROFR window does not start, and nobody notices for two weeks.',
              '**A company that is slow to answer.** Stock administration is rarely anyone’s main job at a growing startup.',
              '**A buyer who cannot be approved.** A competitor, or a buyer who would push the holder count past a limit the company cares about.',
              '**Changed terms.** If the price or share count changes after the notice, the company may treat it as a new notice and restart the window.',
            ],
          },
          'For a broker, the lesson from Rafael’s trade is that the price is the first agreement, not the last. The company is a third party to every private secondary, and its documents set the timeline. For the conversations that come before this stage, see [how a secondaries broker keeps 40 counterparties straight](/playbooks/secondaries-broker-counterparties-across-messaging-apps).',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'A single trade like this runs through a seller, a buyer, a stock administrator, an escrow agent and often two sets of lawyers, each in a different app. In Merger, the messaging accounts you connect sit in one inbox, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to approve onto the Deal Desk, with the conversation attached. The notice date and the company’s answer stay with the trade.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'Forge Global, What happens when a company exercises its ROFR',
        href: 'https://forgeglobal.com/insights/private-market-education/what-happens-when-company-exercises-rofr/',
        accessed: '2026-11-26',
      },
      {
        label: 'MicroVentures, Right of first refusal is a common obstacle in secondary transactions',
        href: 'https://microventures.com/right-of-first-refusal',
        accessed: '2026-11-26',
      },
      {
        label: 'Morrison & Foerster via CLS Blue Sky Blog, Buying shares of private companies from existing shareholders',
        href: 'https://clsbluesky.law.columbia.edu/2020/08/06/morrison-foerster-discusses-buying-shares-of-private-companies-from-existing-shareholders',
        accessed: '2026-11-26',
      },
      {
        label: 'Nasdaq Private Market, How to sell private company stock',
        href: 'https://www.nasdaqprivatemarket.com/shareholders/',
        accessed: '2026-11-26',
      },
    ],
  },
  {
    slug: 'real-estate-syndication-distribution-waterfall-explained',
    type: T.guide,
    audience: 'Real estate syndicators and investors',
    title: 'How a real estate syndication waterfall works: preferred return, return of capital and the split',
    description:
      'How a real estate syndication distribution waterfall works, tier by tier: the preferred return, return of capital, catch-up and the sponsor’s promote, with illustrative math.',
    dek: 'Every syndication decides, in advance, who gets paid first when the money comes in. That order is the waterfall. Here is how the common version works and what to read for in an operating agreement.',
    published: '2026-11-26',
    readMinutes: 7,
    illustrative: false,
    sections: [
      {
        heading: 'What a waterfall is',
        blocks: [
          'In a real estate syndication, a sponsor (the general partner) finds a property, raises equity from investors (the limited partners), and runs the asset. The money that comes back, from rent during the hold and from the sale at the end, is split between the two groups according to a schedule written into the operating agreement. Because the money fills one tier before it spills into the next, the schedule is called a waterfall.',
          'Waterfalls vary a lot from deal to deal. The structure below is a common one, not a standard. Read the actual agreement, and treat the figures as typical ranges and illustrative math, not investment, legal or tax advice.',
        ],
      },
      {
        heading: 'The tiers, in order',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'Tier 1: the preferred return',
                text: 'Investors receive a target annual return on their capital before the sponsor shares in profits. It is often 6% to 8% a year. It is a priority, not a guarantee: if the property does not produce the cash, the pref is not paid, though in many deals the shortfall accrues and is owed later.',
              },
              {
                title: 'Tier 2: return of capital',
                text: 'Investors get their original money back. During the hold this rarely happens; it usually comes from a refinance or the sale.',
              },
              {
                title: 'Tier 3: the catch-up (in some deals)',
                text: 'The sponsor receives most or all of the next dollars until it has its agreed share of the profit paid so far. Catch-ups are common in private equity funds and less common in smaller syndications.',
              },
              {
                title: 'Tier 4: the split',
                text: 'What is left is shared. 70/30 or 80/20, investors to sponsor, are common. The sponsor’s share is the promote, sometimes called carried interest.',
              },
            ],
          },
          'Some deals add more tiers: the split moves in the sponsor’s favor, say from 70/30 to 60/40, once investors pass a higher return hurdle, often measured as an internal rate of return. Each extra tier rewards the sponsor for results above the plan.',
        ],
      },
      {
        heading: 'Illustrative math',
        blocks: [
          {
            type: 'callout',
            title: 'Illustrative math',
            text: 'Investors put in 5 million dollars. The deal has an 8% simple, cumulative preferred return and a 70/30 split, with no catch-up. The pref is 400,000 dollars a year, but the property pays out 250,000 a year for five years, so 750,000 of unpaid pref builds up. At the sale, 8 million dollars is left for the equity. First, 750,000 pays the unpaid pref. Next, 5 million returns the investors’ capital. The remaining 2.25 million is split 70/30: 1.575 million to investors and 675,000 to the sponsor.',
          },
          'Add it up. Investors received 1.25 million during the hold, then 750,000, then 5 million, then 1.575 million: 8.575 million on 5 million invested. The sponsor’s promote is 675,000, paid only because the investors got their pref and their money back first. If the sale had brought in 5.75 million or less, there would have been nothing left to split, and no promote.',
        ],
      },
      {
        heading: 'Why each side reads the waterfall differently',
        blocks: [
          'For investors, the early tiers are the protection. A cumulative pref and a full return of capital before any split mean the sponsor is only paid a share of profits when there are profits to share. Investors tend to focus on how high the pref is and whether it accrues.',
          'For the sponsor, the later tiers are the business model. Acquisition and asset management fees are mainly meant to cover the cost of finding and running the deal. The promote is where a sponsor makes most of its money, and only if the deal beats the plan. That is why sponsors negotiate hardest over the split and the hurdles above the pref.',
          'In private equity funds, the same idea comes in two versions. A whole-fund waterfall, often called European, returns capital and the pref across every deal in the fund before carry is paid. A deal-by-deal waterfall, often called American, can pay carry on each winning deal sooner. Most single-property syndications are one deal, so the question rarely comes up, but it matters for sponsors who raise a fund across several properties.',
        ],
      },
      {
        heading: 'The details that change the numbers',
        blocks: [
          {
            type: 'list',
            items: [
              '**Cumulative or not.** With a cumulative pref, unpaid amounts carry forward, as in the example. Without it, a missed year is gone.',
              '**Simple or compounding.** A compounding pref grows on the unpaid balance, which favors investors when payouts fall short.',
              '**What the pref applies to.** Usually unreturned capital. After a refinance returns part of the capital, the pref often shrinks with it.',
              '**Operating cash vs sale proceeds.** Many agreements run cash flow during the hold and money from a sale or refinance through different waterfalls.',
              '**Sponsor fees.** Acquisition, asset management and disposition fees are usually paid outside the waterfall, so they reduce what reaches it.',
              '**Sponsor co-investment.** When the sponsor also invests its own money, that portion is usually treated like any other investor’s capital.',
            ],
          },
        ],
      },
      {
        heading: 'Questions investors commonly ask a sponsor',
        blocks: [
          {
            type: 'list',
            items: [
              'Is the preferred return cumulative, and is it simple or compounding?',
              'Is there a catch-up, and how much of each dollar goes to the sponsor during it?',
              'At what return does the split change, and how is that return measured?',
              'Which fees come out before the waterfall?',
              'What happens to the pref after a refinance returns part of the capital?',
            ],
          },
          'The same five questions are worth answering on the sponsor side before the raise starts, because the answers end up in the offering documents and in every investor call. For how the raise itself runs, see [a syndicator’s raise from a WhatsApp intro to signed documents](/playbooks/real-estate-syndicator-capital-raise-from-intro-to-signature).',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'Investor questions about the waterfall arrive in WhatsApp, LinkedIn and Telegram long before anyone opens the operating agreement. In Merger, the messaging accounts you connect sit in one inbox, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to approve onto the Deal Desk, with the conversation attached, so the answers you gave each investor stay with the raise.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'Wall Street Prep, Real estate waterfall',
        href: 'https://www.wallstreetprep.com/knowledge/real-estate-waterfall/',
        accessed: '2026-11-26',
      },
      {
        label: 'BiggerPockets, A real estate investor’s guide to the equity waterfall',
        href: 'https://www.biggerpockets.com/blog/real-estate-waterfall-investors-guide',
        accessed: '2026-11-26',
      },
      {
        label: 'InvestNext, Common real estate waterfall structures',
        href: 'https://www.investnext.com/blog/common-real-estate-waterfall-structures/',
        accessed: '2026-11-26',
      },
      {
        label: 'Wikipedia, Distribution waterfall',
        href: 'https://en.wikipedia.org/wiki/Distribution_waterfall',
        accessed: '2026-11-26',
      },
    ],
  },
  // ── 2026-11-27 ───────────────────────────────────────────────────────────
  {
    slug: 'commercial-real-estate-purchase-agreement-terms-explained',
    type: T.list,
    audience: 'Commercial real estate investors and brokers',
    title: 'Commercial real estate purchase agreement terms, explained in plain language',
    description:
      'Earnest money, the due diligence period, going hard, estoppels, financing contingencies and prorations: the commercial property contract terms that decide who can walk away and when.',
    dek: 'A commercial property deal is mostly a schedule of dates. Each one decides who can still walk away, and what it costs them. Here are the terms that set those dates, one at a time.',
    published: '2026-11-27',
    readMinutes: 7,
    illustrative: false,
    sections: [
      {
        heading: 'Why the contract matters more than the price',
        blocks: [
          'The price on a commercial property usually gets agreed in a letter of intent, often in a few messages. The purchase and sale agreement that follows is where the real negotiation happens: how much the buyer puts at risk, for how long they can investigate, and what the seller promises about the building.',
          'The terms below are common in US commercial deals, but contracts, customs and state law vary. This is a plain-language overview, not legal advice. A real estate attorney should read the actual agreement.',
        ],
      },
      {
        heading: 'The terms, in the order they usually come up',
        blocks: [
          {
            type: 'list',
            items: [
              '**Letter of intent (LOI).** A short, usually non-binding summary of price, deposit, timing and key conditions. It sets the frame for the contract, and parts of it, such as confidentiality or exclusivity, can be binding even when the rest is not.',
              '**Earnest money deposit.** Money the buyer puts up to show the offer is serious. In commercial deals it is commonly about 1% to 3% of the price, and some contracts add a second deposit later. On a 4 million dollar building, 2% is 80,000 dollars.',
              '**Escrow agent.** The deposit does not go to the seller. A neutral third party holds it, very often the title company working on the deal, and releases it according to the contract.',
              '**Due diligence period.** A window, set in the contract, during which the buyer inspects the property, reviews leases and financials, orders reports and lines up financing. During this window the buyer can usually terminate and get the deposit back.',
              '**Going hard.** When the due diligence period ends without the buyer terminating, the deposit typically becomes non-refundable. From that point, a buyer who walks away for a reason the contract does not allow usually loses it.',
              '**Title commitment and survey.** The title company reports what is recorded against the property: liens, easements, restrictions. The survey shows boundaries and encroachments. The contract sets a deadline for the buyer to object and for the seller to cure or decline.',
              '**Estoppel certificates.** Statements signed by tenants confirming their rent, lease dates, deposits and whether either side is in default. They let the buyer check that the rent roll matches what tenants say.',
              '**Financing contingency.** A right to terminate if the buyer cannot get the loan described in the contract. Sellers often push to shorten it or remove it, because it keeps the deposit at risk of coming back.',
              '**Seller representations.** Statements about the property, such as no known environmental problems, no pending lawsuits, leases as disclosed. Many commercial sales are largely "as is", with a short list of representations that survive closing for a limited time.',
              '**Closing date and extensions.** The day ownership and money change hands. Contracts often let the buyer extend once or twice, sometimes for an added deposit.',
              '**Prorations.** Rent, property taxes and operating costs for the month of closing are split between buyer and seller by date, and tenant security deposits are usually credited to the buyer.',
              '**Assignment.** Whether the buyer can transfer the contract to another entity, which matters when an investor group forms a new company to own the property.',
            ],
          },
        ],
      },
      {
        heading: 'How the deposit and the dates fit together',
        blocks: [
          {
            type: 'callout',
            title: 'Illustrative math',
            text: 'A buyer agrees to pay 4 million dollars for a small retail center and puts down a 2% earnest money deposit, 80,000 dollars, held by the title company. The contract gives the buyer a due diligence period to review leases, estoppels and inspections. If the buyer terminates inside that window, the 80,000 dollars usually comes back. If the window ends and the buyer later walks away without a contractual reason, the seller usually keeps it.',
          },
          'That is why experienced buyers line up their inspections, lender and lease review in the first days of the period, not the last. And it is why sellers watch the date the deposit goes hard more closely than almost anything else in the contract: before it, the buyer has an option; after it, the buyer has a commitment with money behind it.',
        ],
      },
      {
        heading: 'What each side usually negotiates',
        blocks: [
          {
            type: 'table',
            head: ['Term', 'Buyer usually wants', 'Seller usually wants'],
            rows: [
              ['Deposit', 'Smaller, fully refundable for longer', 'Larger, going hard sooner'],
              ['Due diligence period', 'Longer, with an option to extend', 'Shorter, with no extensions'],
              ['Financing contingency', 'Included, with a realistic loan description', 'Removed or very short'],
              ['Representations', 'More of them, surviving longer after closing', 'Fewer, "as is" where possible'],
              ['Closing extensions', 'Available without extra cost', 'Available only for an added deposit'],
            ],
          },
          'None of these is right or wrong on its own. A buyer with cash and a short checklist can offer a hard deposit early and win a competitive deal. A buyer who needs a loan and has many tenants to check may need more time, and should ask for it in the LOI rather than in the contract.',
        ],
      },
      {
        heading: 'Questions worth answering before the LOI goes out',
        blocks: [
          {
            type: 'list',
            items: [
              'How big is the deposit, and is there a second one?',
              'Exactly when does it go hard, counted from what day?',
              'What does the buyer need to see in due diligence, and can it be done in the time asked for?',
              'Is there a financing contingency, and what loan does it describe?',
              'Which tenants must deliver estoppels before closing?',
              'Can the buyer assign the contract to a new entity?',
            ],
          },
          'For how the same steps look when the asset is a business rather than a building, see [business purchase agreement terms, explained](/playbooks/business-purchase-agreement-terms-explained).',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'Most of these terms are first floated in a message: a deposit in a WhatsApp thread, a closing date in LinkedIn, a tenant question in a Telegram group. In Merger, the messaging accounts you connect sit in one inbox, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to approve onto the Deal Desk, with the conversation attached, so what each side said before the contract is easy to find.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'A.CRE (Adventures in CRE), The earnest money deposit',
        href: 'https://www.adventuresincre.com/the-earnest-money-deposit/',
        accessed: '2026-11-27',
      },
      {
        label: 'Acquisition Stars, LOI earnest money deposit guide',
        href: 'https://acquisitionstars.com/loi-guides/loi-earnest-money-deposit',
        accessed: '2026-11-27',
      },
    ],
  },
  {
    slug: 'recourse-vs-non-recourse-commercial-real-estate-loans',
    type: T.comparison,
    audience: 'Commercial real estate investors and syndicators',
    title: 'Recourse vs non-recourse loans in commercial real estate: who pays if the deal goes wrong',
    description:
      'Recourse vs non-recourse commercial real estate loans: what each means for the borrower, where each is common, and how bad boy carve-outs can turn a non-recourse loan into a personal one.',
    dek: 'Two loans can carry the same rate and the same amount and still put very different things at risk. The difference is what the lender can take if the loan is not repaid.',
    published: '2026-11-27',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'The one question behind both terms',
        blocks: [
          'Every commercial real estate loan is secured by the property. The question recourse answers is what happens if the property is not enough. Can the lender only take the building, or can it also come after the borrower, and the people who signed a guarantee, for the rest?',
          'This is a plain-language overview. Loan documents, guarantees and state law vary, and the exact wording decides who owes what. It is not legal or investment advice.',
        ],
      },
      {
        heading: 'Side by side',
        blocks: [
          {
            type: 'table',
            head: ['', 'Recourse loan', 'Non-recourse loan'],
            rows: [
              ['If the loan defaults', 'The lender can take the property and pursue the borrower or guarantor for any shortfall', 'The lender generally looks only to the property'],
              ['Who is personally exposed', 'The borrower, and usually the sponsor through a personal guarantee', 'Generally no one, unless a carve-out is triggered'],
              ['Where it is common', 'Construction, bridge and other shorter-term loans', 'Longer-term permanent loans on stabilized, performing properties, including CMBS'],
              ['What the lender relies on', 'The property and the guarantor’s balance sheet', 'The property’s income and value'],
              ['The catch', 'A bad outcome can reach personal assets', 'Carve-outs can make the loan partly or fully recourse'],
            ],
          },
        ],
      },
      {
        heading: 'How a recourse loan works',
        blocks: [
          'With a recourse loan, the borrower is personally liable for the outstanding balance in addition to the property itself. In practice the borrower is often a single-purpose company, so the lender asks the sponsor to sign a personal guarantee. If the property is foreclosed on and sold for less than the debt, the lender can pursue the guarantor for the difference.',
          'Recourse is common on loans where the property is not yet producing stable income: ground-up construction, heavy renovation, or a short bridge loan while a building is leased up. The lender is taking a bet on a business plan, so it wants a person standing behind it.',
          {
            type: 'callout',
            title: 'Illustrative math',
            text: 'A sponsor borrows 6 million dollars on a recourse bridge loan to reposition an office building. The plan stalls, the loan defaults, and the building sells at foreclosure for 4.5 million. With full recourse, the lender can pursue the guarantor for the 1.5 million shortfall, plus costs the loan documents allow. With a non-recourse loan and no carve-out triggered, the lender would generally absorb that loss.',
          },
          'Recourse is not always all or nothing. Some loans are recourse for a set percentage of the balance, or only until the property hits an income target, after which the guarantee burns off.',
        ],
      },
      {
        heading: 'How a non-recourse loan works',
        blocks: [
          'With a non-recourse loan, the lender agrees in advance that if the loan is not repaid, it will look to the property and its income, not to the borrower’s other assets. These loans are usually reserved for stabilized, performing properties, where the rent roll alone can support the debt. Non-recourse has long been a staple of commercial mortgage-backed securities (CMBS) loans.',
          'Because the lender cannot fall back on a guarantor, it leans harder on the property: debt service coverage, occupancy, lease terms, reserves. A non-recourse loan is often harder to qualify for and may come with less flexibility, such as prepayment limits, in exchange for keeping the sponsor’s personal assets out of it.',
        ],
      },
      {
        heading: 'Bad boy carve-outs: when non-recourse stops being non-recourse',
        blocks: [
          'Almost every non-recourse loan comes with exceptions, commonly called bad boy carve-outs, backed by a guarantee from the sponsor. They cover acts the borrower controls and the lender cannot price.',
          {
            type: 'list',
            items: [
              '**Losses only.** Lesser breaches, such as misapplying rents, failing to pay property taxes or insurance, or environmental problems, typically make the guarantor liable for the lender’s actual losses from that act.',
              '**Full recourse.** Serious acts, such as a voluntary bankruptcy filing, fraud or misrepresentation, or an unapproved transfer, typically make the whole loan recourse to the guarantor.',
              '**Quiet triggers.** Some documents also tie full liability to a change in control of the borrower, taking on additional debt, or breaching separateness covenants. Court cases have shown that a loosely drafted covenant can make a non-recourse loan fully recourse in a downturn.',
            ],
          },
          'The practical point: the carve-out list is where a non-recourse loan’s real risk sits. It is worth reading line by line with counsel before the term sheet is signed, not at closing.',
        ],
      },
      {
        heading: 'How sponsors and investors think about the choice',
        blocks: [
          {
            type: 'list',
            items: [
              '**Business plan.** A value-add or construction plan usually means recourse, or a recourse bridge loan followed by a non-recourse refinance once the property is stabilized.',
              '**Personal balance sheet.** Lenders size a guarantee against the guarantor’s net worth and liquidity, so a recourse loan can limit how many deals a sponsor can take on at once.',
              '**Investors in a syndication.** Limited partners are usually not guarantors either way. The guarantee sits with the sponsor, and investors commonly ask who signed it and on what terms, because a sponsor under personal pressure may make different decisions.',
              '**Questions to ask a lender.** Is the loan full, partial or non-recourse? Does any guarantee burn off, and when? Which carve-outs are losses only and which are full recourse?',
            ],
          },
          'For how investors and the sponsor share the money once the loan is paid, see [how a real estate syndication waterfall works](/playbooks/real-estate-syndication-distribution-waterfall-explained).',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'Loan terms rarely arrive in one place. A lender quotes a rate on LinkedIn, a guarantee question comes up in a WhatsApp group with your partners, a term sheet lands in Slack. In Merger, the messaging accounts you connect sit in one inbox, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to approve onto the Deal Desk, with the conversation attached.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'PropertyMetrics, Recourse vs non-recourse loans',
        href: 'https://propertymetrics.com/blog/recourse-vs-non-recourse-loans',
        accessed: '2026-11-27',
      },
      {
        label: 'ArentFox Schiff, Non-recourse carve-outs: borrower and guarantor considerations',
        href: 'https://www.afslaw.com/perspectives/alerts/non-recourse-carve-outs-borrower-and-guarantor-considerations',
        accessed: '2026-11-27',
      },
    ],
  },
  // ── 2026-11-28 ───────────────────────────────────────────────────────────
  {
    slug: '1031-exchange-walkthrough-sell-a-building-and-buy-the-next-one',
    type: T.useCase,
    audience: 'Commercial real estate investors',
    title: 'A 1031 exchange, step by step: selling one building and buying the next within 180 days',
    description:
      'An illustrative 1031 exchange walkthrough: the qualified intermediary, the 45-day identification deadline, the 180-day closing deadline, and what makes part of the gain taxable.',
    dek: 'An investor sells a warehouse and wants to keep the gain working instead of paying tax on it now. The rules give her two clocks, a middleman who holds the money, and very little room for error.',
    published: '2026-11-28',
    readMinutes: 7,
    illustrative: true,
    sections: [
      {
        heading: 'What a 1031 exchange is',
        blocks: [
          'A 1031 exchange, named after Section 1031 of the US tax code, lets an investor sell real property held for business or investment and buy other real property without recognizing the gain at the time of the sale. The tax is deferred, not forgiven: it carries into the new property. Since 2018 the rule applies to real property only.',
          'The property must be held for business or investment. A personal home does not qualify, and neither does property held mainly to resell, such as a quick flip.',
          'This walkthrough is illustrative. The tax treatment of any real exchange depends on the facts, and an investor planning one should work with a tax advisor and a qualified intermediary from the start. It is not tax or legal advice.',
        ],
      },
      {
        heading: 'The sale: day 0',
        blocks: [
          'Elena owns a small industrial warehouse she bought nine years ago. A buyer agrees to pay 2.4 million dollars, and the sale is set to close on March 3. She wants to move the money into a larger property closer to her other holdings, and her broker first raises the idea of an exchange in a WhatsApp thread two months before closing.',
          'Before closing, she signs an exchange agreement with a qualified intermediary, an independent company that will hold the sale proceeds. This matters: if the money is paid to Elena, or she can reach it, the exchange can fail. At closing on March 3, the net proceeds go straight to the intermediary.',
          {
            type: 'callout',
            title: 'Two clocks start on the day of the sale',
            text: 'Day 45 (April 17 in this example) is the last day to identify replacement properties in writing. Day 180 (August 30) is the last day to close on them, or the due date of that year’s tax return including extensions, if that comes first. Both are counted in calendar days, weekends and holidays included, and generally cannot be extended except under IRS disaster relief.',
          },
        ],
      },
      {
        heading: 'Identification: day 1 to 45',
        blocks: [
          'For six weeks, Elena’s broker sends listings, a lender sends rate sheets on LinkedIn, and two owners she knows mention buildings they might sell. Most fall away quickly. By day 40 she has three candidates: a flex industrial building, a small retail strip, and a medical office.',
          'Identification has rules of its own. Elena signs a written list describing the properties and delivers it to the intermediary before midnight on day 45. The common limits are:',
          {
            type: 'list',
            items: [
              '**Three-property rule.** Identify up to three properties of any value.',
              '**200% rule.** Identify more than three, as long as their combined value is no more than 200% of the property sold.',
              '**95% exception.** Exceed both limits and the list generally fails, unless the investor ends up buying at least 95% of the value identified.',
            ],
          },
          'Elena uses the three-property rule. Listing a backup matters: if the first choice falls through after day 45, she can only buy something already on the list.',
        ],
      },
      {
        heading: 'Contract and closing: day 46 to 180',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'Day 52: offer on the flex building',
                text: 'Elena offers 2.6 million dollars. The contract gives her 30 days of due diligence and a closing date of day 110, leaving room before day 180 if anything slips.',
              },
              {
                title: 'Day 70: a diligence problem',
                text: 'The roof report is worse than expected. Elena negotiates a price reduction instead of walking away, because her backups on the list are weaker deals.',
              },
              {
                title: 'Day 110: closing',
                text: 'The intermediary wires the exchange funds to the closing. Elena adds a new loan for the rest. Title passes to her, and the exchange is complete.',
              },
            ],
          },
          'After year end, she reports the exchange on IRS Form 8824 with her tax return.',
        ],
      },
      {
        heading: 'What makes part of the gain taxable',
        blocks: [
          'An exchange does not have to be all or nothing. Value Elena receives that is not like-kind property, commonly called boot, is generally taxable up to the amount of her gain.',
          {
            type: 'list',
            items: [
              '**Cash left over.** If the intermediary returns unused proceeds after the exchange, that cash is generally taxable.',
              '**Less debt.** If the new loan is smaller than the debt paid off on the old building and the difference is not made up with cash, the reduction can be treated as boot.',
              '**Non-property items.** Some closing costs paid from exchange funds can create taxable amounts. Which ones depends on the facts.',
            ],
          },
          'The general rule of thumb investors use: to defer all of the gain, buy property of equal or greater value, reinvest all the net cash, and replace the debt that was paid off.',
        ],
      },
      {
        heading: 'Where these exchanges usually go wrong',
        blocks: [
          {
            type: 'list',
            items: [
              '**No intermediary at closing.** Once the investor receives the sale proceeds, it is usually too late to start an exchange.',
              '**A list that is too thin.** One identified property and one bad inspection can end the exchange.',
              '**A timeline that assumes everything goes right.** Financing, title and diligence all have to fit inside 180 days.',
              '**Changing the owner.** The taxpayer who sells generally needs to be the taxpayer who buys.',
            ],
          },
          'For the contract terms that shape the purchase side, see [commercial real estate purchase agreement terms, explained](/playbooks/commercial-real-estate-purchase-agreement-terms-explained).',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'An exchange runs on short deadlines and many conversations: listings from brokers in WhatsApp groups, lenders on LinkedIn, owners on Signal. In Merger, the messaging accounts you connect sit in one inbox, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to approve onto the Deal Desk, with the conversation attached, so each candidate property and who sent it stays easy to find.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'IRS, Like-kind exchanges: real estate tax tips',
        href: 'https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips',
        accessed: '2026-11-28',
      },
      {
        label: 'IPX1031, 1031 exchange deadlines and identification requirements',
        href: 'https://www.ipx1031.com/deadlines-and-identification-requirements/',
        accessed: '2026-11-28',
      },
    ],
  },
  {
    slug: 'how-a-seller-transition-period-works-after-a-business-sale',
    type: T.guide,
    audience: 'Business brokers, search funders and small business buyers',
    title: 'How the seller transition period works after a small business sale',
    description:
      'What a seller transition period covers after a business sale: typical length, training vs paid consulting, what the SBA allows, and the terms to agree in writing before closing.',
    dek: 'The keys change hands at closing. The relationships, the habits and the know-how take longer. The transition period is how a buyer gets them, and it works best when both sides write it down early.',
    published: '2026-11-28',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'What the transition period is',
        blocks: [
          'In most small business sales, the seller agrees to stay involved for a while after closing to hand the business over: introduce the buyer to key customers, staff and suppliers, explain how things actually run, and answer questions. That handover is the transition period.',
          'It usually sits in the purchase agreement as a promise from the seller, often with a separate consulting or employment agreement if the seller is paid for the time. This guide is a plain-language overview, not legal or tax advice, and terms vary by deal.',
        ],
      },
      {
        heading: 'How long it usually lasts',
        blocks: [
          'There is no single standard. BizBuySell describes initial training as lasting a few weeks to a few months, and Morgan & Westfield describes transitions ranging from weeks to months, with more complex operations needing longer.',
          {
            type: 'list',
            items: [
              '**Owner-operator businesses.** A shop or service business with a handful of staff often needs a few weeks of side-by-side work, then phone availability.',
              '**Relationship-heavy businesses.** Where customers buy because of the owner, buyers often ask for a longer handover so those relationships move over gradually.',
              '**Larger buyers.** Strategic and private equity buyers sometimes want the seller to stay a year or more, often under an employment agreement.',
            ],
          },
        ],
      },
      {
        heading: 'Training vs consulting',
        blocks: [
          'Two different things often get called the transition.',
          {
            type: 'table',
            head: ['', 'Training', 'Consulting after'],
            rows: [
              ['When', 'Right after closing', 'After the training ends'],
              ['How it is defined', 'Often a set number of hours within a set window', 'Hourly or monthly, as needed'],
              ['Paid?', 'Often included in the price', 'Usually paid under a separate agreement'],
              ['Purpose', 'Hand over the basics', 'Answer questions as they come up'],
            ],
          },
          'Writing training as hours within a window, for example a fixed number of hours over the first three months, avoids an argument about whether the seller has done enough.',
        ],
      },
      {
        heading: 'What the SBA allows',
        blocks: [
          'Many small business purchases are financed with SBA 7(a) loans, and the SBA limits how long the seller can stay. For a complete change of ownership, the seller generally cannot remain as an officer, director or key employee, but may stay on as a consultant for a limited time.',
          'Under SBA SOP 50 10 8.1, which applies to loans approved on or after October 1, 2026, that consulting period is a maximum of 24 months, up from 12 months under earlier rules, according to the lender law firm Starfield & Smith. Lenders also look at whether the consulting pay is for real work, not a disguised part of the price. Buyers using SBA financing should confirm the current rules with their lender before agreeing terms.',
          'For the loan itself, see [how an SBA 7(a) loan business acquisition works](/playbooks/how-an-sba-7a-loan-business-acquisition-works).',
        ],
      },
      {
        heading: 'The terms to agree before closing',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'Length and hours',
                text: 'How many weeks of training, how many hours a week, and whether it is on site.',
              },
              {
                title: 'Scope',
                text: 'Which customers, suppliers and staff the seller will introduce, and which systems and processes they will walk through.',
              },
              {
                title: 'Announcements',
                text: 'Who tells employees and customers, in what order, and with what message. A rumor before closing can cost more than a lower offer.',
              },
              {
                title: 'Pay after training',
                text: 'Whether consulting after the training is paid, at what rate, for how long, and how either side can end it.',
              },
              {
                title: 'Limits on the seller',
                text: 'How the transition fits with the non-compete, and that the seller is no longer making decisions once the buyer owns the business.',
              },
            ],
          },
          'For the other terms that sit beside the transition in the purchase agreement, see [business purchase agreement terms, explained](/playbooks/business-purchase-agreement-terms-explained).',
        ],
      },
      {
        heading: 'Where transitions commonly get stuck',
        blocks: [
          {
            type: 'list',
            items: [
              '**The seller keeps deciding.** Staff are used to asking the owner, and the owner is used to answering. A clear line on the first day after closing, that the buyer now makes decisions, helps everyone.',
              '**Hours nobody tracks.** If the agreement says a number of hours, a simple shared log avoids a dispute about whether they were used.',
              '**Relationships that stay personal.** A customer who has called the owner’s mobile for fifteen years will keep doing it unless the seller hands the call over, in person, with the buyer there.',
              '**Payment tied to the handover.** When part of the price depends on results after closing, such as a seller note or an earnout where allowed, the seller has a stake in the transition. Both sides should agree in writing what the seller is and is not responsible for.',
              '**Health, family or a move.** Plans change. The agreement can say what happens if the seller cannot complete the training, for example remote support instead of on-site time.',
            ],
          },
        ],
      },
      {
        heading: 'Signs the transition is working',
        blocks: [
          {
            type: 'list',
            items: [
              'Key customers have met the buyer and know who to call.',
              'Staff take day-to-day questions to the buyer, not the seller.',
              'Suppliers and the landlord have the buyer’s contact details and have confirmed terms.',
              'The seller’s questions list gets shorter each week.',
            ],
          },
          'If none of that is happening by the halfway point, both sides are better off saying so early and agreeing what changes.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'During a handover, the questions arrive everywhere: a supplier on WhatsApp, a customer on LinkedIn, the seller answering from Signal at night. In Merger, the messaging accounts you connect sit in one inbox, intros can be saved to the Rolodex linked to the message they came from, and with your own Anthropic API key Claude can flag conversations for you to review.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'BizBuySell, Buyer training after a business sale',
        href: 'https://www.bizbuysell.com/learning-center/article/buyer-training-after-business-sale/',
        accessed: '2026-11-28',
      },
      {
        label: 'Morgan & Westfield, Complete the transition',
        href: 'https://morganandwestfield.com/buy/buyers-guide/complete-the-transition/',
        accessed: '2026-11-28',
      },
      {
        label: 'Starfield & Smith, Change of ownership transactions under SOP 50 10 8.1 (September 2026)',
        href: 'https://starfieldsmith.com/2026/09/best-practices-change-of-ownership-transactions-under-sop-50-10-8-1-what-sba-lenders-need-to-know/',
        accessed: '2026-11-28',
      },
      {
        label: 'Starfield & Smith, Proceed with caution: consulting agreements',
        href: 'https://starfieldsmith.com/2023/02/best-practices-proceed-with-caution-consulting-agreements/',
        accessed: '2026-11-28',
      },
    ],
  },
  // ── 2026-12-04 ───────────────────────────────────────────────────────────
  {
    slug: 'private-credit-direct-lending-loan-terms-explained',
    type: T.list,
    audience: 'Private equity, independent sponsors and private credit',
    title: 'Private credit loan terms, explained: what a direct lender’s term sheet actually says',
    description:
      'Leverage multiple, SOFR plus a spread, the upfront fee or OID, unitranche, covenants, call protection and amendments: the terms on a direct lending term sheet, in plain language.',
    dek: 'More company buyouts are now financed by private credit funds instead of banks. The term sheet looks short. Each line decides how much the deal really costs.',
    published: '2026-12-04',
    readMinutes: 7,
    illustrative: false,
    sections: [
      {
        heading: 'Who the lender is',
        blocks: [
          'A direct lender is a private credit fund that lends straight to a company, most often to finance a buyout by a private equity firm or an independent sponsor. Instead of a bank arranging a loan and selling it to many investors, one lender, or a small club of lenders, makes the loan and holds it.',
          'That changes the conversation. There is one counterparty to negotiate with, the terms can be tailored, and the lender expects to be paid for that certainty. Below are the terms that show up on most direct lending term sheets, in the order a buyer usually meets them.',
          'This is a plain-language overview. Terms vary by lender, deal size and market conditions. It is not legal, tax or investment advice.',
        ],
      },
      {
        heading: 'The terms, one by one',
        blocks: [
          {
            type: 'list',
            items: [
              '**1. Facility size and leverage multiple.** Lenders size the loan against the company’s EBITDA. In the lower middle market, Deerpath Capital describes borrowers often carrying about 3.5x to 4.5x debt to EBITDA. A company with 8 million dollars of EBITDA might borrow about 30 million.',
              '**2. Interest: SOFR plus a spread.** The rate floats. It is a base rate, usually SOFR, plus a fixed spread agreed at signing. When SOFR moves, the coupon moves with it. Some loans also set a floor, a minimum base rate the lender will use even if SOFR falls below it.',
              '**3. The upfront fee, or OID.** Lenders usually take a fee at closing, often as original issue discount: the lender funds slightly less than the face amount, and the borrower repays the full amount. BlackRock, citing KBRA DLD, puts the market average OID at about 1.15% as of June 2026.',
              '**4. Unitranche or senior plus junior.** A unitranche puts what used to be a senior loan and a junior or mezzanine loan into one facility with one blended rate and one set of documents. When several lenders share it, they often agree among themselves who is repaid first, a first out and last out split the borrower does not usually sign.',
              '**5. Delayed draw and revolver.** Many facilities include a delayed draw term loan, money committed now that the borrower can draw later for add-on acquisitions, and a revolving line for working capital. Lenders commonly charge a fee on the committed but unused amount.',
              '**6. Covenants.** Middle market direct loans commonly include financial maintenance covenants, tests checked every quarter, such as a maximum ratio of debt to EBITDA. Breaking one does not end the loan by itself, but it gives the lender a seat at the table.',
              '**7. Amortization and maturity.** Most of the principal is usually due at maturity, with small scheduled repayments along the way and sometimes an annual sweep of excess cash.',
              '**8. Call protection.** If the borrower repays early, for example in a sale or a refinancing, the lender may be owed a prepayment premium in the first years. It protects the lender’s expected return on a loan it priced to hold.',
              '**9. Amendments and add-ons.** When the company wants to buy another business or change a term, it asks the lender. Deerpath notes that add-on loans also give lenders a chance to adjust fees or spreads when market pricing has changed.',
            ],
          },
        ],
      },
      {
        heading: 'Illustrative math: the whole cost of one loan',
        blocks: [
          {
            type: 'callout',
            title: 'Illustrative math',
            text: 'A sponsor buys a company with 8 million dollars of EBITDA and borrows 30 million, about 3.75x. The spread is 6% over SOFR, so the spread alone costs 1.8 million a year, plus SOFR on 30 million. The upfront fee at 1.15% is about 345,000, paid at closing. If the company is sold in year one and the loan carries a prepayment premium, that is owed too. Figures are illustrative, not a quote.',
          },
          'The point of the exercise: the headline spread is only one line. A slightly higher spread with a smaller fee and no call protection can cost less than a lower spread with a large fee and a premium for repaying early, depending on how long the loan is outstanding.',
        ],
      },
      {
        heading: 'Why borrowers pay more than a bank loan',
        blocks: [
          'Direct loans usually cost more than broadly syndicated loans. OHA, writing for T. Rowe Price in 2026, describes the premium as generally 150 to 300 basis points over syndicated loans, and notes it reached 235 basis points in August 2026 as syndicated spreads tightened.',
          'Borrowers accept that premium for reasons that matter in a deal:',
          {
            type: 'list',
            items: [
              '**Certainty.** One lender commits to the whole loan, so a buyer does not depend on a syndication going well in a choppy market.',
              '**Speed.** Fewer parties means fewer rounds of documents before closing.',
              '**Flexibility later.** When the business needs an amendment or an add-on loan, there is one relationship to call, not a group of holders.',
              '**Confidentiality.** Financial information goes to one lender or a small club, not a broad market.',
            ],
          },
          'BlackRock described gross asset yield expectations for direct lending rising from about 8.5% at the start of 2026 to around 10%, a reminder that the total cost moves with base rates and spreads.',
        ],
      },
      {
        heading: 'Questions to ask before signing a term sheet',
        blocks: [
          {
            type: 'list',
            items: [
              'What is the all-in cost over the period we actually expect to hold the loan, including the fee and any prepayment premium?',
              'Which covenants are tested, how often, and how much cushion do they leave against our own plan?',
              'How much delayed draw capacity is there for add-ons, and what does it cost while unused?',
              'If there are several lenders, who makes decisions on amendments?',
              'What happens to the loan if the company is sold?',
            ],
          },
          'For how a smaller acquisition is often financed with a government-backed bank loan instead, see [how an SBA 7(a) loan business acquisition works](/playbooks/how-an-sba-7a-loan-business-acquisition-works).',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'Financing conversations run in parallel: one lender on LinkedIn, another in a Slack Connect channel, your co-investors in a WhatsApp group. In Merger, the messaging accounts you connect sit in one inbox, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to approve onto the Deal Desk, with the conversation attached.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'BlackRock, Direct lending: attractive economics in a shifting environment (OID average citing KBRA DLD, June 30, 2026)',
        href: 'https://www.blackrock.com/institutions/en-global/institutional-insights/thought-leadership/direct-lending-in-a-shifting-environment',
        accessed: '2026-12-04',
      },
      {
        label: 'OHA via T. Rowe Price, Why senior direct lending (Fall 2026)',
        href: 'https://www.troweprice.com/en/us/ocredit/insights/why-senior-direct-lending',
        accessed: '2026-12-04',
      },
      {
        label: 'Deerpath Capital, Fundamentals Vol. 2: What makes a deal work (April 2026)',
        href: 'https://www.deerpathcapital.com/wp-content/uploads/2026/04/Deerpath-Fundamentals-Vol.-2-What-Makes-a-Deal-Work.pdf',
        accessed: '2026-12-04',
      },
      {
        label: 'Regions, What is unitranche financing?',
        href: 'https://www.regions.com/insights/commercial/article/what-is-unitranche-financing',
        accessed: '2026-12-04',
      },
    ],
  },
  {
    slug: 'lp-led-vs-gp-led-secondaries-selling-a-fund-stake-vs-a-continuation-vehicle',
    type: T.comparison,
    audience: 'Fund investors, family offices and secondaries',
    title: 'LP-led vs GP-led secondaries: selling a fund stake vs a continuation vehicle',
    description:
      'How the two kinds of secondary deals work: an investor selling a fund stake priced against NAV, and a manager moving companies into a continuation vehicle. With H1 2026 data.',
    dek: 'Both are called secondaries. In one, an investor wants out of a fund. In the other, the manager wants to keep a company longer than the fund allows. The mechanics, and who decides, are different.',
    published: '2026-12-04',
    readMinutes: 7,
    illustrative: false,
    sections: [
      {
        heading: 'Why secondaries exist at all',
        blocks: [
          'An investor in a private equity, venture or real estate fund, a limited partner or LP, commits money for the life of the fund, often ten years or more. The money is called over time, invested in companies, and returned as those companies are sold. There is no redemption button in between.',
          'The secondary market is how that changes. Jefferies counted 118 billion dollars of global secondary volume in the first half of 2026, a record for a first half. It splits into two very different kinds of deal: LP-led and GP-led.',
          'This is a plain-language overview of how they usually work. Fund documents and deal terms vary. It is not legal, tax or investment advice.',
        ],
      },
      {
        heading: 'Side by side',
        blocks: [
          {
            type: 'table',
            head: ['', 'LP-led', 'GP-led'],
            rows: [
              ['Who starts it', 'An investor in the fund', 'The fund manager (the GP)'],
              ['What is sold', 'The investor’s stake in one or more funds', 'One or more companies the fund owns, moved into a new vehicle'],
              ['Why', 'The investor wants cash early or wants to rebalance', 'The manager wants more time or capital for a company it believes in'],
              ['Who decides', 'The seller, with the manager’s consent to the transfer', 'The manager proposes; each existing investor chooses to sell or roll'],
              ['Share of H1 2026 volume (Jefferies)', 'About 47% (56 billion dollars)', 'About 53% (62 billion dollars)'],
            ],
          },
        ],
      },
      {
        heading: 'How an LP-led sale works',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'The investor decides to sell',
                text: 'Common reasons: the investor needs cash, has too much in private markets compared with its target, or wants fewer manager relationships. Pension funds, endowments and family offices all sell.',
              },
              {
                title: 'Buyers price the stake against NAV',
                text: 'NAV is the fund’s own most recent value of its holdings. Buyers bid a percentage of it, based on the quality of the companies, how much money is still to be called, and how soon they expect cash back.',
              },
              {
                title: 'The buyer takes over the commitment',
                text: 'The buyer pays for the value already invested and also steps into any unfunded commitment: money the seller had promised the fund but not yet paid in.',
              },
              {
                title: 'The manager consents and the transfer closes',
                text: 'Fund agreements usually require the manager’s approval to transfer a stake. Transfer documents are signed and the buyer becomes the new limited partner.',
              },
            ],
          },
          'Pricing differs a lot by strategy. Jefferies reports average LP portfolio pricing of about 87% of NAV in H1 2026 across strategies: about 91% for buyout, 89% for credit, 79% for venture and 68% for real estate.',
          {
            type: 'callout',
            title: 'Illustrative math',
            text: 'A family office holds a stake in a buyout fund with 10 million dollars of NAV and 2 million of unfunded commitment. At 91% of NAV, a buyer pays about 9.1 million and takes over the obligation to fund the remaining 2 million when the manager calls it. If part of the price is deferred, the seller might receive some of the 9.1 million at closing and the rest a year later. Figures are illustrative.',
          },
          'Deferred payment is common. Jefferies found that about 26% of LP sales in H1 2026 included a deferral, and about a third had some structured element.',
        ],
      },
      {
        heading: 'How a GP-led continuation vehicle works',
        blocks: [
          'A GP-led deal starts with the manager. Its fund is near the end of its life, but it owns a company it believes has more room to grow. Selling now could mean selling early; holding means the fund’s investors wait longer for their money.',
          'The common solution is a continuation vehicle: a new fund, managed by the same manager, that buys the company from the old fund. New secondary investors put up most of the money.',
          {
            type: 'steps',
            items: [
              {
                title: 'The manager sets a price',
                text: 'The price is usually tested through a process run by an advisor, with a lead secondary buyer setting terms. Because the manager sits on both sides, investors look closely at how the price was set.',
              },
              {
                title: 'Each existing investor chooses',
                text: 'Investors in the old fund can sell their share of the company at that price and take cash, or roll their interest into the continuation vehicle and stay invested.',
              },
              {
                title: 'New money comes in',
                text: 'Secondary buyers fund the cash paid to sellers, and often extra capital for the company’s next stage.',
              },
              {
                title: 'The manager’s economics reset',
                text: 'The manager often rolls its own gain into the new vehicle and agrees a new fee and carry arrangement with the new investors.',
              },
            ],
          },
        ],
      },
      {
        heading: 'What each side watches',
        blocks: [
          {
            type: 'list',
            items: [
              '**Sellers in an LP-led sale** watch the discount to NAV, how old the NAV is, and whether a deferral is worth a slightly higher headline price.',
              '**Buyers in an LP-led sale** watch the unfunded commitment, the quality of the underlying companies and when they expect cash back.',
              '**Existing investors in a GP-led deal** watch the price, the time they are given to decide, and whether rolling means new fees.',
              '**New investors in a GP-led deal** watch concentration: a continuation vehicle can hold a single company, so the bet is narrower than a fund.',
            ],
          },
          'For how a secondary trade in a single private company’s shares settles, which is different again, see [a pre-IPO secondary trade walkthrough](/playbooks/pre-ipo-secondary-trade-walkthrough-rofr-transfer-approval-and-settlement).',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'Secondary processes move through many conversations at once: a seller on LinkedIn, buyers on Telegram and WhatsApp, an advisor in Slack. In Merger, the messaging accounts you connect sit in one inbox, intros can be saved to the Rolodex linked to the message they came from, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to review.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'Jefferies, Global Secondary Market Review, July 2026 (H1 2026 volume, LP-led and GP-led split, pricing by strategy, deferrals)',
        href: 'https://www.jefferies.com/wp-content/uploads/sites/4/2026/07/Jefferies-Global-Secondary-Market-Review-July-2026.pdf',
        accessed: '2026-12-04',
      },
      {
        label: 'Carta, GP-led secondaries, explained',
        href: 'https://carta.com/learn/private-funds/private-equity/strategies/secondaries/gp-led-secondaries/',
        accessed: '2026-12-04',
      },
      {
        label: 'Cooley, A primer on continuation funds in private equity and venture capital',
        href: 'https://thefundlawyer.cooley.com/primer-continuation-funds-in-private-equity-and-venture-capital/',
        accessed: '2026-12-04',
      },
    ],
  },
  // ── 2026-12-05 ───────────────────────────────────────────────────────────
  {
    slug: 'search-fund-walkthrough-from-raising-search-capital-to-buying-a-company',
    type: T.useCase,
    audience: 'Search funds and ETA',
    title: 'A search fund, step by step: from raising search capital to buying one company',
    description:
      'An illustrative search fund walkthrough: raising search capital, the roughly 20-month search, the LOI, financing the purchase and the first year as CEO. With Stanford GSB data.',
    dek: 'A first-time searcher raises money to spend up to two years looking for one business to buy and run. Most of the work happens in conversations with owners, brokers and investors.',
    published: '2026-12-05',
    readMinutes: 7,
    illustrative: true,
    sections: [
      {
        heading: 'What a search fund is',
        blocks: [
          'A search fund is a way for an operator, often a recent business school graduate, to buy and run a single small company. Instead of raising a fund to make many investments, the searcher raises a small pool of money just to pay for the search: a salary, travel, legal work and diligence. When the searcher finds a company, the same investors usually get the first chance to fund the purchase.',
          'Stanford GSB has tracked these funds since 1996. In its 2026 study, published in July 2026, about 58% of search funds since 1996 acquired a company, acquiring one typically took around 20 months, and the median purchase price in 2024 and 2025 was 16 million dollars. As of December 31, 2025, search funds as a group had produced an aggregate IRR of 33.9% and a 4.75x return on invested capital. Those are aggregates across many funds; plenty of individual searches never buy anything, and some acquisitions lose money.',
          'The walkthrough below is illustrative. It is not investment, legal or tax advice.',
        ],
      },
      {
        heading: 'Raising search capital: month 0',
        blocks: [
          'Maya spent six years in operations at a logistics company and finished business school in May. She wants to run a profitable, unglamorous business with steady customers. She writes a short memo on what she will look for: a company with a long record of profits, recurring revenue, a fragmented industry and an owner who wants to retire.',
          'She sends the memo to investors who specialize in search funds, mostly through warm introductions on LinkedIn and email. Over two months, about a dozen investors each buy a unit of the search capital. In return they get two things: their search money back with a premium if a deal closes, and the right, not the obligation, to invest in the acquisition.',
          {
            type: 'callout',
            title: 'Search capital is the cheap part',
            text: 'The money raised for the search is small compared with the price of the company. Its job is to buy time and diligence. The acquisition itself is financed later, with a mix of investor equity, bank or SBA debt and often a seller note.',
          },
        ],
      },
      {
        heading: 'The search: months 1 to 18',
        blocks: [
          'Maya builds her own pipeline. She calls and messages owners directly, works with business brokers who list companies in her target size, and asks her investors for introductions. The first months are mostly no: wrong industry, too small, an owner who is curious but not ready.',
          {
            type: 'list',
            items: [
              '**Owner outreach.** Short, specific messages to owners in her chosen industries. A few reply. Some prefer WhatsApp, some a phone call, a few LinkedIn.',
              '**Broker deal flow.** Brokers send teasers, and Maya signs NDAs to see the full information memorandum.',
              '**Investor updates.** She sends her investors a short update every month or two: companies reviewed, calls taken, LOIs sent.',
            ],
          },
          'By month 14 she has looked at hundreds of companies, had first calls with dozens of owners, and submitted three indications of interest. Two go nowhere: one owner decides not to sell, and in the other the numbers do not hold up.',
        ],
      },
      {
        heading: 'The LOI: month 18',
        blocks: [
          'The third conversation started in a message to the founder of a regional commercial cleaning company. He is 64, has run the business for 25 years, and his children do not want it. After four calls and a site visit, Maya sends a letter of intent.',
          'The LOI names a price based on a multiple of adjusted earnings, sets a period of exclusivity, and lays out the structure: most of the price in cash at closing, part as a seller note, and an expectation that the owner stays for a transition period. For how those pieces usually work, see [seller note vs earnout](/playbooks/seller-note-vs-earnout-how-each-pays-the-seller) and [how a seller transition period works](/playbooks/how-a-seller-transition-period-works-after-a-business-sale).',
        ],
      },
      {
        heading: 'Diligence and financing: months 18 to 21',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'Quality of earnings',
                text: 'An accounting firm tests whether the earnings the price is based on are real and repeatable. See [a quality of earnings walkthrough](/playbooks/quality-of-earnings-review-walkthrough-for-a-small-business-sale).',
              },
              {
                title: 'Legal and customer diligence',
                text: 'Lawyers review contracts and leases. Maya speaks with the largest customers, with the owner’s permission, to understand how the relationships work.',
              },
              {
                title: 'The equity round',
                text: 'Maya sends her search investors an acquisition memo. Most choose to invest. A couple pass, and their share goes to others in the group.',
              },
              {
                title: 'The debt',
                text: 'A lender provides senior debt and the seller note sits behind it. The purchase agreement is negotiated and signed.',
              },
            ],
          },
          'The deal closes in month 21, close to the typical timeline in the Stanford data.',
        ],
      },
      {
        heading: 'How the searcher gets paid',
        blocks: [
          'Maya draws a salary as CEO. Her real upside is equity: searchers commonly earn a share of the company’s common equity that vests in stages, part at closing, part over time and part when investor returns pass agreed levels. The exact terms vary by deal, which is why searchers and investors negotiate them carefully before the acquisition closes.',
        ],
      },
      {
        heading: 'The first year as CEO',
        blocks: [
          'Most experienced investors give new searcher-CEOs the same advice: change very little in the first months. Maya spends her time with employees and customers, learns how the work gets done, and keeps the former owner close during the transition period.',
          {
            type: 'list',
            items: [
              '**Keep customers.** Meet the top accounts in person in the first 90 days.',
              '**Keep people.** The supervisors know how the business actually runs.',
              '**Report to the board.** Search investors usually sit on the board and expect regular, plain updates.',
            ],
          },
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'A search runs on hundreds of conversations: owners on WhatsApp and LinkedIn, brokers in Telegram groups, investors on Slack. In Merger, the messaging accounts you connect sit in one inbox, intros can be saved to the Rolodex linked to the message they came from, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to approve onto the Deal Desk.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'Stanford GSB, Search funds keep offering a proven path to ownership, July 13, 2026 (2026 Search Fund Study: acquisition rate, time to acquire, median price, IRR and ROI)',
        href: 'https://gsb.stanford.edu/insights/search-funds-keep-offering-proven-path-ownership',
        accessed: '2026-12-05',
      },
      {
        label: 'Stanford GSB, 2024 Search Fund Study',
        href: 'https://gsb.stanford.edu/faculty-research/case-studies/2024-search-fund-study',
        accessed: '2026-12-05',
      },
    ],
  },
  {
    slug: 'how-a-capital-call-works-in-a-private-fund',
    type: T.guide,
    audience: 'Fund investors, family offices and fund managers',
    title: 'How a capital call works in a private fund',
    description:
      'How private equity and venture funds call capital: the commitment, the notice, the typical 10 to 14 day window, what a missed call costs, and how credit lines change the timing.',
    dek: 'An investor commits money to a fund on day one but sends it in pieces over years, each time the manager asks. Here is how those requests work.',
    published: '2026-12-05',
    readMinutes: 6,
    sections: [
      {
        heading: 'Commitment first, money later',
        blocks: [
          'When an investor, the limited partner or LP, joins a private equity or venture fund, it signs a commitment: a promise to provide up to a set amount over the life of the fund. Very little of that money moves on day one. The manager, the general partner or GP, asks for it when it needs it. Each request is a capital call, also called a drawdown.',
          'The part of the commitment not yet called is the unfunded commitment. An LP that commits 5 million dollars and has sent 2 million has 3 million unfunded, and must be ready to send it when asked.',
          'Why work this way? A fund buys companies one at a time, often over several years. Calling money only when a deal is ready means investors are not paying fees on, or earning nothing from, cash that sits idle in the fund.',
        ],
      },
      {
        heading: 'What a call is used for',
        blocks: [
          {
            type: 'list',
            items: [
              '**New investments.** The main reason. The fund has agreed to buy a company and needs the equity for closing.',
              '**Follow-on investments.** More money for companies the fund already owns.',
              '**Fees and expenses.** Management fees and fund costs such as legal and audit work, as the fund agreement allows.',
            ],
          },
          'Most calls happen during the investment period, the early years when the fund is still buying. Carta describes the deployment period as usually about five years, with many funds putting most of their capital to work within 18 to 36 months. After that, calls slow down and are mostly for follow-ons and expenses.',
        ],
      },
      {
        heading: 'How a call works, step by step',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'The GP sends a notice',
                text: 'The notice states how much each LP owes, the due date, the purpose, and wire instructions. Each LP’s share is its commitment as a percentage of the fund.',
              },
              {
                title: 'The LP has a set window',
                text: 'The fund agreement fixes the notice period. Merrill describes it as often about two weeks, Carta as typically 10 to 14 days, and a Morgan Lewis deskbook as 10 business days for many funds. It varies by fund.',
              },
              {
                title: 'The LP wires the money',
                text: 'Large LPs plan for calls in advance. Individuals and family offices may need to sell other holdings to have cash ready, which is one reason the notice period exists.',
              },
              {
                title: 'The fund records it',
                text: 'The called amount moves from unfunded to contributed capital on the LP’s account, and later distributions are measured against it.',
              },
            ],
          },
        ],
      },
      {
        heading: 'What happens if an LP misses a call',
        blocks: [
          'Missing a call is a default, and fund agreements treat it seriously because one missing investor can put a whole closing at risk. Common remedies described by Merrill and Carta include:',
          {
            type: 'list',
            items: [
              '**Penalty interest** on the late amount.',
              '**Forfeiture or dilution** of part of the LP’s interest in the fund.',
              '**A forced sale** of the LP’s stake to other investors or a third party, often at a reduced value.',
              '**Suspended distributions** to the defaulting LP.',
              '**Legal action** to recover the amount and any losses it caused.',
            ],
          },
          'In practice, as Carta notes, LPs rarely fail to meet a call. The remedies are written to be severe so that they almost never need to be used.',
        ],
      },
      {
        heading: 'Credit lines change the timing',
        blocks: [
          'Many funds keep a subscription or capital call line of credit: a short-term loan backed by the LPs’ unfunded commitments. When a deal must close fast, the fund borrows on the line, sometimes the same day, and calls capital from LPs later to repay it.',
          'For LPs this means fewer, larger and more predictable calls. It also changes the numbers: because money goes in later, a fund’s IRR can look higher than it would without the line, even though the total profit is similar. Investors reviewing a fund’s returns often ask how much of the history used a credit line.',
        ],
      },
      {
        heading: 'What to check in a fund agreement',
        blocks: [
          {
            type: 'list',
            items: [
              '**Notice period.** How many days, and calendar or business days.',
              '**Investment period.** How long the GP can call capital for new deals.',
              '**Recallable distributions.** Whether money paid back can be called again.',
              '**Default remedies.** Which of the remedies above apply, and how much discretion the GP has.',
              '**Credit lines.** Whether the fund can use one, for how long a draw may stay open, and how it is disclosed.',
            ],
          },
          'For how an LP can sell a fund stake before the fund ends, including the unfunded commitment, see [LP-led vs GP-led secondaries](/playbooks/lp-led-vs-gp-led-secondaries-selling-a-fund-stake-vs-a-continuation-vehicle).',
          'Terms differ by fund and by jurisdiction. This guide explains common practice and is not investment or legal advice.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'Fund managers and LPs coordinate a lot of this in chat: a co-investor on WhatsApp, an LP question on LinkedIn, the deal team in Slack. In Merger, the messaging accounts you connect sit in one inbox, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to review.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'Merrill Lynch, How do capital calls work?, October 22, 2026',
        href: 'https://www.ml.com/lets-talk-alts-essentials/how-do-capital-calls-work.html',
        accessed: '2026-12-05',
      },
      {
        label: 'Carta, Capital calls',
        href: 'https://carta.com/learn/private-funds/management/capital-calls/',
        accessed: '2026-12-05',
      },
      {
        label: 'Morgan Lewis, Venture Capital and Private Equity Funds Deskbook: capital calls',
        href: 'https://www.morganlewis.com/-/media/files/special-topics/vcpefdeskbook/fundoperation/vcpefdeskbook_capitalcalls.pdf',
        accessed: '2026-12-05',
      },
    ],
  },
  // ── 2026-12-06 ───────────────────────────────────────────────────────────
  {
    slug: 'due-diligence-request-list-explained-what-a-buyer-asks-for-after-the-loi',
    type: T.list,
    audience: 'Business buyers, sellers and brokers',
    title: 'The due diligence request list, explained: what a buyer asks for after the LOI',
    description:
      'Financial, tax, legal, contracts, people, IP, operations and insurance: the eight sections of a typical due diligence request list, what each asks for and why.',
    dek: 'The letter of intent is signed. Within days, the seller gets a spreadsheet with a hundred or more lines on it. Here is what those lines are, and what the buyer is really checking.',
    published: '2026-12-06',
    readMinutes: 7,
    illustrative: false,
    sections: [
      {
        heading: 'What the list is for',
        blocks: [
          'A letter of intent sets the price and the main terms, but it is usually based on what the seller has said so far. Due diligence is where the buyer checks it. The request list is the buyer’s index of everything it wants to see before it signs a purchase agreement.',
          'Papermark, a data room provider, describes lists of about 80 to 150 items for lower middle market deals, sent within days of the signed LOI, with buyers expecting a first delivery within one to two weeks. Larger and regulated deals can run to several hundred lines.',
          'The seller answers by uploading documents to a shared folder, the data room, and by answering questions in writing. The list is long, but most of it falls into eight sections.',
          'This is a plain-language overview of common practice. Lists differ by industry, deal size and buyer. It is not legal, tax or investment advice.',
        ],
      },
      {
        heading: 'The eight sections, one by one',
        blocks: [
          {
            type: 'list',
            items: [
              '**1. Financial.** Annual profit and loss statements, balance sheets and cash flow statements, commonly for the last three to five years, plus monthly figures for the last 24 to 36 months. Bank statements, revenue by customer, receivables and payables aging, a debt schedule, and the support for every add-back in the adjusted EBITDA the price was based on. This section is where the price gets tested.',
              '**2. Tax.** Federal and state income tax returns, commonly three to five years, sales and use tax filings, payroll tax filings and the entity’s tax classification. The buyer is looking for liabilities that could follow the business after closing, especially in a stock purchase.',
              '**3. Legal and corporate.** Formation documents, bylaws or the operating agreement, the cap table, shareholder and buy-sell agreements, any convertible notes or SAFEs, and a list of the consents the sale needs. The buyer is confirming who owns what and who has to say yes.',
              '**4. Contracts and customers.** The largest customer and supplier contracts, often the top 10 to 20, with a schedule of any change of control or anti-assignment clauses, and a customer concentration analysis. A key contract that can be ended when the company is sold changes the value of the deal.',
              '**5. People.** An employee census, an org chart, agreements with key employees, the contractor list and how each contractor is classified, benefit plans, and any severance or change of control payments the sale would trigger.',
              '**6. IP and technology.** Patents and trademarks, agreements showing employees and contractors assigned their work to the company, software and open source inventories, security policies and any record of data incidents, and privacy policies.',
              '**7. Operations and regulatory.** Business licenses and permits, and whether they transfer to a new owner, a map of the supply chain and a list of key equipment.',
              '**8. Insurance, litigation, real estate and environmental.** Insurance policies and loss history, a summary of any pending or threatened claims, property leases, and environmental reports where the business owns or uses property that calls for one.',
            ],
          },
        ],
      },
      {
        heading: 'How the work is staged',
        blocks: [
          'Not everything is due on day one. Buyers usually mark each line by priority. Papermark’s sample list puts about a quarter of the items in week one: the core financials, tax returns, the cap table and the largest contracts, because those decide whether the deal still works at the agreed price. The rest follows over the next weeks, with questions coming back as the buyer’s accountants and lawyers read.',
          {
            type: 'callout',
            title: 'Illustrative timeline',
            text: 'An LOI is signed on day 0. The request list arrives on day 3. The seller uploads the week-one items by day 14, while the buyer’s accountants start a quality of earnings review. Follow-up questions arrive in batches through weeks three to six. Open items narrow until the purchase agreement and its disclosure schedules are ready to sign. Timing is illustrative; many deals take longer.',
          },
          'For what the accountants do with the financial section, see the [quality of earnings walkthrough](/playbooks/quality-of-earnings-review-walkthrough-for-a-small-business-sale). For how diligence fits into the whole sale, see the [asset sale vs stock sale comparison](/playbooks/asset-sale-vs-stock-sale-what-the-buyer-actually-buys).',
        ],
      },
      {
        heading: 'What sellers can do before the list arrives',
        blocks: [
          'Most delays in diligence come from documents that exist but cannot be found, or numbers that do not match from one report to the next. Sellers and their brokers can shorten the process by preparing before the LOI:',
          {
            type: 'list',
            items: [
              '**Close the books monthly.** Three years of clean annual statements and two to three years of monthly figures answer the first and most important section.',
              '**Write down the add-backs.** Every adjustment to EBITDA needs a reason and a receipt.',
              '**Collect the contracts.** Signed copies of customer, supplier and lease agreements, with renewal and change of control terms noted.',
              '**Check the cap table.** Every holder, every grant and every convertible instrument, matched to signed documents.',
              '**Name one owner for the process.** One person who tracks each request, who answered it and what is still open.',
            ],
          },
        ],
      },
      {
        heading: 'What the buyer does with the answers',
        blocks: [
          'Diligence ends in one of four ways. The deal closes on the agreed terms. The price or structure changes, for example a lower price, a larger escrow or part of the price moved into an earnout. The purchase agreement adds specific protections for something the buyer found. Or the buyer walks away, which is why many LOIs give it that right during the exclusivity period.',
          'Whatever the result, the answers become part of the deal record. Statements the seller made in diligence often reappear as representations in the purchase agreement, and the disclosure schedules list the exceptions.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'Diligence questions rarely stay in the data room. The buyer’s accountant asks on WhatsApp, the broker follows up on LinkedIn, the seller answers from Telegram at night. In Merger, the messaging accounts you connect sit in one inbox, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to approve onto the Deal Desk, with the conversation attached.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'Papermark, Due diligence request list in 2026: the 120 documents buyers ask for (October 15, 2026)',
        href: 'https://www.papermark.com/blog/due-diligence-request-list',
        accessed: '2026-12-06',
      },
    ],
  },
  {
    slug: 'safe-vs-convertible-note-how-each-converts-into-equity',
    type: T.comparison,
    audience: 'Founders, angels and early-stage investors',
    title: 'SAFE vs convertible note: how each one turns into equity',
    description:
      'Both let a startup raise money now and set the price later. One is debt with interest and a maturity date, the other is not. How each converts, with illustrative math.',
    dek: 'At the earliest rounds, most startups do not sell shares at a fixed price. They sell a promise of shares later. The two common versions look similar and behave differently.',
    published: '2026-12-06',
    readMinutes: 7,
    illustrative: false,
    sections: [
      {
        heading: 'The shared idea',
        blocks: [
          'A priced round needs a valuation, a new class of preferred stock and a full set of documents. For a company raising its first few hundred thousand dollars, that is slow and expensive. So most early rounds use a convertible instrument instead: the investor pays now, and receives shares later, when the company raises a priced round.',
          'Two terms decide how many shares the investor eventually gets. The **valuation cap** sets the highest valuation at which the money converts. The **discount** gives the investor a lower price than the new round’s investors pay. Many instruments have one or both.',
          'The two common instruments are the convertible note and the SAFE, the simple agreement for future equity that Y Combinator published. CRV, citing Carta, says about 90% of pre-seed rounds now use SAFEs.',
          'This is a plain-language comparison. Terms vary, and this is not legal, tax or investment advice.',
        ],
      },
      {
        heading: 'Side by side',
        blocks: [
          {
            type: 'list',
            items: [
              '**What it is.** A convertible note is a loan that converts into equity. A SAFE is not debt; it is a right to future shares.',
              '**Interest.** A note accrues interest, often between 2% and 8% a year according to Y Combinator, and the interest usually converts into shares too. A SAFE has no interest.',
              '**Maturity.** A note has a maturity date, commonly 18 to 24 months. If no priced round has happened by then, the investor can in principle ask to be repaid, which forces a negotiation. A SAFE has no maturity date.',
              '**Discount.** Notes commonly carry a discount of 10% to 20%, according to CRV. SAFEs can carry a discount, a cap, or both.',
              '**Ownership math.** The standard YC SAFE today is post-money: the investor’s ownership is the amount invested divided by the post-money valuation cap, fixed at signing. A note’s ownership is only an estimate until it converts, because interest and the cap math depend on the later round.',
              '**Rank if the company fails or sells early.** As debt, a note ranks ahead of equity. Y Combinator describes the SAFE as junior to debt and on par with preferred stock.',
              '**Paperwork.** A SAFE is one short standard document. A note is longer and often negotiated.',
            ],
          },
        ],
      },
      {
        heading: 'Illustrative math: the same 500,000 two ways',
        blocks: [
          'A startup has 5 million shares. An angel invests 500,000. Eighteen months later the company raises a Series A at a 10 million pre-money valuation, a price of 2.00 per share.',
          {
            type: 'callout',
            title: 'As a convertible note',
            text: 'The note carries 6% simple interest, a 20% discount and a 5 million cap. After 18 months it has grown to about 545,000. The discount price is 1.60 per share; the cap price is 5 million divided by 5 million shares, 1.00 per share. The note converts at the lower of the two, 1.00, into about 545,000 shares. Figures are illustrative.',
          },
          {
            type: 'callout',
            title: 'As a post-money SAFE',
            text: 'The SAFE has a 5 million post-money cap and no discount. 500,000 divided by 5 million is 10%. The angel knows from day one that the SAFE converts into 10% of the company as it stands just before the Series A, before the new money dilutes everyone. Figures are illustrative.',
          },
          'The difference matters most when a company raises several rounds of SAFEs. Y Combinator’s example: five 100,000 SAFEs at a 5 million post-money cap sell 10% of the company in total, not 2%. Founders who track each SAFE separately can be surprised by how much they have sold.',
        ],
      },
      {
        heading: 'Which one, and when',
        blocks: [
          {
            type: 'list',
            items: [
              '**SAFEs suit** quick, small, early checks where both sides want a standard document and no repayment date hanging over the company.',
              '**Notes suit** investors who want the protection of debt and interest, and situations where a bridge loan between rounds is expected to convert soon.',
              '**Either way, model the round.** Before signing, put every SAFE and note into the cap table and run the next priced round to see what each holder ends up with.',
            ],
          },
          'Once a SAFE or note converts, the investor usually holds the same preferred stock as the new round, so the Series A terms, such as the liquidation preference, then apply to that money too.',
        ],
      },
      {
        heading: 'Questions to ask before signing either one',
        blocks: [
          {
            type: 'list',
            items: [
              'Is the cap pre-money or post-money, and does the investor understand which?',
              'Is there a discount, a cap, or both, and does the investor get the better of the two at conversion?',
              'For a note: what is the interest rate, when is the maturity date, and what happens if no priced round has closed by then?',
              'What happens if the company is sold before a priced round? Most instruments give the investor a choice between getting the money back and converting.',
              'Is there a side letter, for example a pro rata right in the next round or a most favored nation clause that matches better terms given to later investors?',
            ],
          },
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'Early rounds come together in messages: an angel on WhatsApp, a scout on X, a fund partner on LinkedIn. In Merger, the messaging accounts you connect sit in one inbox, intros can be saved to the Rolodex linked to the message they came from, and with your own Anthropic API key Claude can flag a conversation for you to review.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'Y Combinator, SAFE vs convertible note vs priced equity round',
        href: 'https://www.ycombinator.com/safe/safe-vs-convertible-note',
        accessed: '2026-12-06',
      },
      {
        label: 'CRV, SAFE vs convertible note: a complete guide for early-stage founders (February 10, 2026)',
        href: 'https://crv.com/content/safe-vs-convertible-note',
        accessed: '2026-12-06',
      },
    ],
  },

  // ── 2026-12-07 ───────────────────────────────────────────────────────────
  {
    slug: 'employee-tender-offer-walkthrough-how-startup-employees-sell-shares-before-an-ipo',
    type: T.useCase,
    audience: 'Founders, startup employees and secondaries investors',
    title: 'A tender offer, step by step: how startup employees sell shares before an IPO',
    description:
      'An illustrative tender offer walkthrough: the buyer, board approval, the offer documents, the 20-business-day window, caps, pricing and settlement. With Carta data.',
    dek: 'A late-stage company lets employees sell some of their shares, years before any IPO. Here is how one round of selling works, from the first investor conversation to cash in the account.',
    published: '2026-12-07',
    readMinutes: 7,
    illustrative: true,
    sections: [
      {
        heading: 'What a tender offer is',
        blocks: [
          'Employees at a private startup usually hold stock or options they cannot easily sell. There is no public market, and most companies restrict transfers. A tender offer is one of the few organized ways out before an IPO or acquisition.',
          'Carta describes a tender offer as a structured liquidity event that lets many holders, usually employees and early investors, sell shares at a set price, either back to the company or to an outside investor. When the company buys, it is a buyback. When an investor buys, it is a third-party tender, run with the company’s approval.',
          'The walkthrough below is an illustrative composite. Names, firms and figures are invented. It is not legal, tax or investment advice, and every tender has its own documents.',
        ],
      },
      {
        heading: 'Month 0: an investor wants in',
        blocks: [
          'Harrow Labs is a Series D software company with about 300 employees. A growth fund that missed the last round asks the CFO, first on LinkedIn and then on a call, whether it could buy common stock from employees. The fund wants a bigger position. Many employees, some with the company for six years, want to turn part of their equity into cash.',
          'The CFO brings it to the board. The board has to agree on three things before anything is announced: how much stock can be sold in total, at what price, and who may sell.',
          {
            type: 'callout',
            title: 'Why the company runs it',
            text: 'Letting employees sell one by one to whoever asks would scatter the cap table and could raise the company’s 409A valuation in unpredictable ways. One organized tender, on the company’s terms, keeps control in one place.',
          },
        ],
      },
      {
        heading: 'Setting the price, the size and the caps',
        blocks: [
          '**Price.** Carta notes tenders are often priced in line with the last primary round or at a discount, because employees sell common stock while the last round’s investors bought preferred stock with more rights. In Carta’s data for the first half of 2025, the median tender was priced at no discount to the last round, while a quarter of tenders were at a discount of 15% or more.',
          '**Size.** In the same Carta data, the median tender at Series C or later companies was 27.6 million dollars, and at Series B or earlier 5 million dollars. Harrow sets its tender at 30 million.',
          '**Caps.** Most companies limit how much each person can sell. Carta’s data shows a median cap of 25% of an employee’s shares in company buybacks and 20% in third-party tenders. Harrow chooses 20%, so an engineer holding 40,000 vested shares can sell up to 8,000.',
          '**Eligibility.** The company also decides who qualifies: current employees only, or former employees and early investors too, and whether shares from recently exercised options count. Carta gives the example of requiring shares to have been held for at least six months after exercise.',
        ],
      },
      {
        heading: 'The offer opens: 20 business days',
        blocks: [
          'Counsel and the buyer prepare the offer documents, including an Offer to Purchase that explains the price, the process, the risks and a summary of the tax consequences, along with financial information about the company.',
          'Under SEC rules, a tender offer must stay open for at least 20 business days. That window gives every eligible holder time to read the documents, ask questions, talk to an advisor and decide. Harrow holds two internal Q and A sessions and posts a written FAQ so every employee gets the same answers.',
          'Lena, a senior engineer, has vested options and some shares she exercised two years ago. She has three choices: sell nothing, sell up to her cap, or sell part of it. She talks to a tax advisor first, because how each block of stock is taxed depends on what kind it is and how long she has held it.',
        ],
      },
      {
        heading: 'The tax questions every seller should ask',
        blocks: [
          {
            type: 'list',
            items: [
              '**Is the tender treated as compensation?** Carta notes that when a tender is compensatory, any amount above the company’s fair market value, its 409A price, can be taxed as ordinary income and withheld.',
              '**Am I selling shares I already own, or exercising and selling in one step?** Exercising and selling at once can mean ordinary income on the spread and can give up favorable treatment for incentive stock options.',
              '**How long have I held them?** For shares already owned, holding periods decide whether a gain is taxed at long-term or short-term rates.',
            ],
          },
          'These rules depend on the person, the type of equity and the country. The company’s documents summarize them, but each seller should get their own advice.',
        ],
      },
      {
        heading: 'How many people sell',
        blocks: [
          'Not everyone sells, and many who sell do not sell their full cap. Carta’s data puts median participation at 56% of eligible holders across stages in the first half of 2025, up from about 37% in early 2021. At Series C and later, the median tender was fully subscribed.',
          'If more shares are offered than the buyer agreed to purchase, the documents say how the excess is handled, usually a pro rata cut so each seller sells a proportional amount. Harrow’s tender is slightly oversubscribed, so each seller’s accepted amount is scaled down a little.',
        ],
      },
      {
        heading: 'Settlement',
        blocks: [
          'When the window closes, the company confirms the final numbers, the buyer wires the purchase money, any withholding is taken out and sellers receive their proceeds. The cap table is updated: the fund now owns common stock, and the employees who sold own less.',
          'Lena sells 8,000 shares, scaled back slightly for the oversubscription. She keeps most of her equity and pays off a loan. The fund gets the position it wanted. The board has one clean record of who sold, at what price and when.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'Tenders start in conversations: a fund partner on LinkedIn, a board member on WhatsApp, a secondaries broker on Telegram. In Merger, the messaging accounts you connect sit in one inbox, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to review and approve onto the Deal Desk, with the conversation attached.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'Carta, A founder’s guide to the tender offer (December 15, 2023)',
        href: 'https://carta.com/learn/equity/liquidity-events/tender-offer/',
        accessed: '2026-12-07',
      },
      {
        label: 'Carta, Tender offers are helping fill the gap left by venture capital’s IPO lull (H1 2025 data)',
        href: 'https://carta.com/data/tender-offers-q2-2025',
        accessed: '2026-12-07',
      },
    ],
  },
  {
    slug: 'how-a-construction-loan-draw-works',
    type: T.guide,
    audience: 'Real estate developers, builders and lenders',
    title: 'How a construction loan draw works, from budget to funded draw',
    description:
      'A construction loan is paid out in draws, not all at once. The budget, the draw request, the inspection, lien waivers, retainage and interest, explained step by step.',
    dek: 'A construction lender commits the full loan at closing and then pays it out piece by piece, only after it sees the work. Here is what happens between “the framing is done” and money in the account.',
    published: '2026-12-07',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'Why construction loans pay out in pieces',
        blocks: [
          'A mortgage on a finished building funds the whole amount at closing. A construction loan cannot, because on day one there is nothing to lend against but land and plans. So the lender commits a total amount and releases it in **draws** as the work is completed and verified.',
          'This protects both sides. The lender only advances money against work that exists. The borrower, according to Built, pays interest only on what has been disbursed, not on the full commitment. Built says construction loan terms typically run 12 to 18 months.',
          'This is a general explainer. Every lender has its own process and documents, and this is not legal or financial advice.',
        ],
      },
      {
        heading: 'Step 1: the approved budget',
        blocks: [
          'Before the first draw, the lender reviews and approves the construction budget, broken into line items: site work, foundation, framing, roofing, mechanical, finishes and so on. Every later draw is measured against this budget.',
          'Lima One, a lender to investors and builders, describes its analysts reviewing the construction or rehab budget up front, and each draw request then marking which budget line items are complete.',
          {
            type: 'callout',
            title: 'The budget is the contract with the lender',
            text: 'If a line item runs over, the money usually has to come from savings elsewhere, a contingency line or the borrower’s own pocket. Moving money between lines often needs the lender’s approval.',
          },
        ],
      },
      {
        heading: 'Step 2: the draw request',
        blocks: [
          'When a stage of work is done, the borrower or general contractor submits a draw request. On commercial projects Built describes the package as a completed AIA G702 and G703, the industry forms for the application for payment and the schedule of values, together with updated budget documents and lien waivers.',
          'The request says, line by line, how much of each item is complete and how much money is being asked for.',
        ],
      },
      {
        heading: 'Step 3: the inspection',
        blocks: [
          'The lender checks the request against the approved budget and orders a site inspection. In Built’s description, the inspector visits and reports the percentage of work completed. If the inspector finds less done than claimed, the draw is cut to match.',
          'Some lenders use faster methods for smaller projects. Lima One says its FastTrack process can verify work and fund a draw in as little as one business day.',
        ],
      },
      {
        heading: 'Step 4: lien waivers and retainage',
        blocks: [
          'Before releasing money, the lender wants proof that the people who did the work have been paid, so that no unpaid subcontractor can put a lien on the property. That proof is the **lien waiver**, collected from the contractor and often from subcontractors and suppliers too.',
          'Most construction contracts also hold back **retainage**, a share of each payment kept until the job is finished. Built puts retainage usually at 5% to 10%, and notes many contracts step it down, often from 10% to 5% once the project passes 50% complete. Retainage is commonly released at substantial completion, after the punch list, final inspections and final lien waivers.',
          'Illustrative math: a framing draw of 200,000 with 10% retainage funds 180,000 now. The other 20,000 stays in the undisbursed loan balance until the end of the job. Figures are illustrative.',
          'State law can cap how much may be withheld, and the rules differ from state to state.',
        ],
      },
      {
        heading: 'Step 5: funding',
        blocks: [
          'Once the package is reviewed, the inspection matches and the waivers are in, the lender approves or adjusts the amount and releases the funds. Built gives an industry baseline of 5 to 15 or more business days from draw submission to funding.',
          'Then the cycle repeats at the next milestone until the building is complete. Lima One describes the process continuing until the project is finished.',
        ],
      },
      {
        heading: 'How interest works during construction',
        blocks: [
          'Interest is usually charged only on the money drawn so far, so the interest bill starts small and grows as the loan is drawn. Lima One calls this non-Dutch interest. A Dutch interest loan, by contrast, charges interest on the full commitment from day one, which is why the term is worth checking on any term sheet.',
          'Because a building under construction earns no rent, many construction budgets include an **interest reserve**, a line item set aside to pay the loan’s own interest during the build. Whether a reserve is required, and how big it is, depends on the lender and the project.',
        ],
      },
      {
        heading: 'Questions to ask a construction lender',
        blocks: [
          {
            type: 'list',
            items: [
              'How long from draw request to funding, and how many draws per month are allowed?',
              'Who does the inspections, and who pays for them?',
              'What documents does each draw need: forms, invoices, lien waivers, photos?',
              'Is interest charged on drawn funds only, or on the full commitment?',
              'How much retainage is held, and when is it released?',
              'Can money move between budget lines, and who must approve it?',
            ],
          },
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'Draw questions travel fast and in every direction: the lender’s draw desk in Slack, the general contractor on WhatsApp, the inspector on Telegram. In Merger, the messaging accounts you connect sit in one inbox, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to approve onto the Deal Desk, with the conversation attached.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'Built, What is retainage in construction? How it works, state laws and release rules (October 13, 2026)',
        href: 'https://getbuilt.com/blog/what-is-retainage-in-construction/',
        accessed: '2026-12-07',
      },
      {
        label: 'Built, What to know about construction loans: a primer for lenders (June 4, 2026)',
        href: 'https://getbuilt.com/blog/what-to-know-about-construction-loans-a-primer-for-lenders/',
        accessed: '2026-12-07',
      },
      {
        label: 'Lima One Capital, The construction draw process explained',
        href: 'https://www.limaone.com/construction-draw-process-explained/',
        accessed: '2026-12-07',
      },
    ],
  },

  // ── 2026-12-08 ───────────────────────────────────────────────────────────
  {
    slug: 'letter-of-intent-terms-explained-what-a-business-purchase-loi-covers',
    type: T.list,
    audience: 'Business buyers, sellers, brokers and search funders',
    title: 'Letter of intent terms explained: what a business purchase LOI covers',
    description:
      'The terms in a typical LOI to buy a business, from price and structure to working capital, exclusivity and the few clauses that bind on signing. Plain language.',
    dek: 'An LOI is usually two to five pages and mostly non-binding. It still sets the shape of everything that follows. Here is what each section does.',
    published: '2026-12-08',
    readMinutes: 7,
    illustrative: false,
    sections: [
      {
        heading: 'What an LOI is for',
        blocks: [
          'A letter of intent, sometimes called a term sheet or an indication of terms, is the document a buyer and seller sign once they agree on the main points of a sale. It comes after the first calls and the seller’s financials, and before the buyer spends serious money on lawyers, accountants and a lender.',
          'Most of it does not bind anyone. Varnum’s guide notes that either party can usually walk away at any point before the definitive purchase agreement is signed. But the LOI is where the price, the structure and the timetable get written down for the first time, and those points rarely get better for the side that left them vague.',
          'This is a plain-language list of the terms most LOIs cover. Every deal is different, rules vary by state and country, and this is not legal, tax or investment advice.',
        ],
      },
      {
        heading: 'The terms, one by one',
        blocks: [
          {
            type: 'list',
            items: [
              '**Price, and what it buys.** The headline number, plus what it assumes. FE International points out that a price only means something next to its definition: is it an enterprise value on a cash-free, debt-free basis, and which items count as debt?',
              '**Consideration mix.** How the price is paid: cash at closing, a seller note paid over time, an earnout tied to future results, or rollover equity the seller keeps in the new company. Two offers with the same headline price can be worth very different amounts to the seller.',
              '**Structure.** Whether the buyer buys the company’s assets or its shares. The choice changes which liabilities move with the business and how each side is taxed, so it is worth settling here, not later.',
              '**Working capital target.** Many LOIs name a normal level of working capital, often called the peg, that the business should be delivered with. If it comes in below the peg at closing, the price usually goes down; above, it goes up. A target written as a number, or a clear method, avoids a fight months later.',
              '**Debt-like items.** Things the buyer may want treated as debt and taken off the price: deferred revenue, unpaid bonuses, customer deposits, accrued taxes. FE International lists these as one of the terms sellers most often overlook.',
              '**Exclusivity.** The seller agrees to stop talking to other buyers for a set period. Varnum puts the typical range at 30 to 90 days. FE International’s review of 25 LOIs and term sheets filed with the SEC in 2026 found a median of 63 days, with 60 days the most common, and suggests a fixed end date counted from signature with no automatic extension.',
              '**Due diligence.** What the buyer will review, roughly how long it will take, and sometimes who pays for the quality of earnings report.',
              '**Financing.** Whether the buyer needs a loan to close and, if so, what kind. A deal that depends on a bank or SBA-backed loan carries a different risk for the seller than an all-equity buyer.',
              '**Escrow and indemnity.** How much of the price may be held back after closing to cover broken promises in the purchase agreement, and for how long.',
              '**Closing conditions and timing.** Third-party consents, landlord approvals, licenses, and a target closing date.',
              '**The seller’s role after closing.** A transition period, an employment or consulting agreement, a non-compete. These shape the seller’s life for years, so they belong in the LOI in outline.',
            ],
          },
        ],
      },
      {
        heading: 'The clauses that do bind',
        blocks: [
          'Most LOIs say plainly that the business terms are not binding. A few clauses are written to bind on signature, because they only work if they do. Both FE International and Varnum list them in similar terms:',
          {
            type: 'list',
            items: [
              '**Exclusivity, or the no-shop.** The seller’s promise not to solicit or negotiate with other buyers during the exclusivity period.',
              '**Confidentiality.** Often by reference to the NDA already signed.',
              '**Expenses.** Usually each side pays its own costs, whatever happens.',
              '**Governing law.** Which state’s or country’s law applies to the binding parts.',
              '**The non-binding statement itself.** The paragraph that says which terms bind and which do not.',
            ],
          },
          {
            type: 'callout',
            title: 'Why the split matters',
            text: 'A seller who signs an LOI gives up leverage on day one, through exclusivity, while the buyer’s price stays non-binding. That is normal, but it is the reason sellers and their advisors push for the important economics, such as the working capital target and the consideration mix, to be written into the LOI rather than left for the purchase agreement.',
          },
        ],
      },
      {
        heading: 'Illustrative example: two LOIs at the same price',
        blocks: [
          'A seller receives two LOIs for her distribution business, both at 8 million.',
          'The first offers 7 million in cash at closing and a 1 million seller note over four years, with a working capital target stated as an amount and 60 days of exclusivity.',
          'The second offers 5.5 million at closing, a 1.5 million earnout tied to revenue growth over three years, a 1 million seller note, a working capital target to be agreed later and 120 days of exclusivity.',
          'On paper the price is equal. In practice, the first puts far more cash in the seller’s hands on day one, leaves less to future performance, and ties up the business for half as long. Figures are illustrative.',
        ],
      },
      {
        heading: 'Questions to ask before signing',
        blocks: [
          {
            type: 'list',
            items: [
              'Is the price on a cash-free, debt-free basis, and which items count as debt?',
              'How much arrives at closing, and how much depends on a note, an earnout or rollover equity?',
              'Is the working capital target a number, a method or a blank?',
              'How long is exclusivity, when exactly does it end, and can it extend itself?',
              'Does the deal depend on a loan, and has the lender seen the numbers?',
              'Which paragraphs bind on signing?',
            ],
          },
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'The terms of an LOI are usually negotiated in messages long before they reach a document: a counter on WhatsApp, a question about the peg on LinkedIn, an exclusivity date agreed on a call and confirmed on Telegram. In Merger, the messaging accounts you connect sit in one inbox, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to review and add to the Deal Desk, with the messages attached.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'FE International, The letter of intent: 12 terms sellers should check before signing',
        href: 'https://www.feinternational.com/blog/the-letter-of-intent-12-terms-sellers-should-check-before-signing',
        accessed: '2026-12-08',
      },
      {
        label: 'Varnum LLP via The National Law Review, M&A letters of intent: top tips for successful deals (September 17, 2025)',
        href: 'https://natlawreview.com/article/ma-letters-intent-top-tips-successful-deals',
        accessed: '2026-12-08',
      },
    ],
  },
  {
    slug: 'yield-maintenance-vs-defeasance-how-prepaying-a-commercial-mortgage-works',
    type: T.comparison,
    audience: 'Commercial real estate owners, buyers and brokers',
    title: 'Yield maintenance vs defeasance: how prepaying a commercial mortgage works',
    description:
      'Selling or refinancing a building with a fixed-rate loan? How yield maintenance, defeasance and step-down prepayment work, which loans use which, and illustrative math.',
    dek: 'A fixed-rate commercial loan is a promise to pay interest for years. Paying it off early means compensating the lender for that promise. There are three common ways to do it.',
    published: '2026-12-08',
    readMinutes: 7,
    illustrative: false,
    sections: [
      {
        heading: 'Why prepayment costs money',
        blocks: [
          'A lender that makes a ten-year fixed-rate loan on a building, or the investors who buy that loan, are counting on a stream of interest payments for ten years. If the owner sells or refinances in year four, that stream stops early. If rates have fallen in the meantime, the lender can only reinvest the money at a lower rate.',
          'So most fixed-rate commercial mortgages say what it costs to leave early. The three structures you will see most often are yield maintenance, defeasance and a step-down schedule. Which one a loan uses matters a great deal when a building is sold, because the cost can decide whether a buyer assumes the loan or the seller pays it off.',
          'This is a plain-language comparison. Loan documents differ, and this is not legal, tax or investment advice.',
        ],
      },
      {
        heading: 'Yield maintenance',
        blocks: [
          'Under yield maintenance, the borrower pays off the loan and adds a lump-sum premium meant to leave the lender as well off as if the loan had run to term.',
          'The premium is based on the gap between the loan’s rate and the current yield on a Treasury of similar remaining term, applied to the payments still to come and discounted to today. The SmartAsset explainer published on Nasdaq gives the simplified form: the present value of the remaining payments times the loan rate minus the Treasury yield.',
          'Two consequences follow. When Treasury yields are well below the loan’s rate, the premium is large. When they are close to or above it, the premium shrinks, and many loans then charge a minimum, commonly 1% of the outstanding balance according to CLS CRE.',
          'CLS CRE notes that yield maintenance is common on agency multifamily loans and some life company loans. Once the payment is made, the lien on the property is released and the loan is gone.',
        ],
      },
      {
        heading: 'Defeasance',
        blocks: [
          'Defeasance does not pay the loan off. It replaces the collateral.',
          'The borrower buys a portfolio of Treasury or similar government securities whose payments match the loan’s remaining payments, date by date. That portfolio becomes the lender’s collateral, the building is released from the mortgage, and a successor entity takes over the loan and keeps paying it from the securities until maturity.',
          'According to CLS CRE, defeasance is the standard on CMBS loans, the loans pooled and sold to bond investors, because those investors expect their scheduled payments to continue. The process often takes 30 to 45 days and involves a defeasance consultant, a securities intermediary and legal work, with consultant fees CLS CRE puts in the tens of thousands of dollars.',
          'The cost moves with rates in the same direction as yield maintenance: when Treasury yields are below the loan rate, buying enough securities costs more than the loan balance. When Treasury yields are above the loan rate, the securities can cost less than the balance, and CLS CRE notes that most CMBS documents have no contractual floor, so the borrower can come out ahead.',
        ],
      },
      {
        heading: 'Step-down prepayment',
        blocks: [
          'The simplest of the three is a fixed schedule of percentages that falls over time. A common pattern is 5-4-3-2-1: 5% of the balance if the loan is repaid in year one, 4% in year two, and so on, with no penalty after year five.',
          'A step-down does not depend on where rates are, so the cost is known on the day the loan closes. CLS CRE says it appears on select agency and portfolio loans rather than on CMBS.',
        ],
      },
      {
        heading: 'Side by side, with illustrative math',
        blocks: [
          {
            type: 'list',
            items: [
              '**What happens to the loan.** Yield maintenance and step-down: repaid and gone. Defeasance: stays in place, backed by securities instead of the building.',
              '**What sets the cost.** Yield maintenance and defeasance: the gap between the loan rate and Treasury yields, and the time left. Step-down: a fixed percentage by year.',
              '**When rates have fallen.** Yield maintenance and defeasance are both expensive. Step-down costs what the schedule says.',
              '**When rates have risen.** Yield maintenance often falls to its minimum. Defeasance can cost less than the balance. Step-down still costs what the schedule says.',
              '**Time and fees.** Yield maintenance and step-down are a payoff calculation. Defeasance is a transaction with outside parties and its own fees.',
            ],
          },
          {
            type: 'callout',
            title: 'Illustrative: a 10 million loan in year three',
            text: 'Under a 5-4-3-2-1 step-down, paying off in year three costs 3%, or 300,000. Under yield maintenance with Treasury yields well below the loan rate, the premium could be several times that; if yields are above the loan rate, it may fall to a 1% floor, 100,000. Under defeasance in the same high-rate case, the securities portfolio could cost less than 10 million before fees. Figures are illustrative.',
          },
        ],
      },
      {
        heading: 'Questions to ask before you sell or refinance',
        blocks: [
          {
            type: 'list',
            items: [
              'Which prepayment structure does the loan use, and is there a lockout period when it cannot be prepaid at all?',
              'Is there a minimum premium, and is there an open period near maturity with no penalty?',
              'Can a buyer assume the loan instead, and what does the servicer charge to approve that?',
              'For defeasance: who chooses the consultant and the successor borrower, and how long will the process take?',
              'Have you had the servicer or a consultant run the actual number for your closing date?',
            ],
          },
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'Prepayment questions tend to surface in messages between a broker, a buyer, the owner and the lender, often in different apps on the same afternoon. In Merger, the messaging accounts you connect sit in one inbox, intros can be saved to the Rolodex linked to the message they came from, and with your own Anthropic API key Claude can flag a conversation for you to review.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'CLS CRE, Yield maintenance vs defeasance: the two dominant CRE permanent loan prepayment structures',
        href: 'https://clscre.com/comparisons/yield-maintenance-vs-defeasance-prepayment.html',
        accessed: '2026-12-08',
      },
      {
        label: 'SmartAsset via Nasdaq, Differences of yield maintenance vs defeasance (December 13, 2024)',
        href: 'https://www.nasdaq.com/articles/differences-yield-maintenance-vs-defeasance',
        accessed: '2026-12-08',
      },
    ],
  },

  // ── 2026-12-09 ───────────────────────────────────────────────────────────
  {
    slug: 'dividend-recap-walkthrough-how-a-private-equity-owner-takes-cash-out-without-selling',
    type: T.useCase,
    audience: 'Private equity, lenders and company owners',
    title: 'A dividend recap, step by step: how a private equity owner takes cash out without selling',
    description:
      'An illustrative dividend recapitalization walkthrough: debt capacity, the new loan, covenants, the solvency check, the payout and the risks. With sources.',
    dek: 'Four years after a buyout, the company has paid down its debt and grown its earnings. The fund wants to return money to its investors, but not sell yet. Here is how one recap works.',
    published: '2026-12-09',
    readMinutes: 7,
    illustrative: true,
    sections: [
      {
        heading: 'What a dividend recap is',
        blocks: [
          'In a dividend recapitalization, a company takes on new debt and uses it to pay a large, one-time dividend to its shareholders. Carta describes it as a form of leveraged recapitalization. Wall Street Prep frames it as a way for private equity firms to get money back from a buyout before they sell the company.',
          'Nothing changes hands. The fund still owns the company. The company simply owes more, and the owners have been paid part of their investment back early.',
          'The walkthrough below is an illustrative composite. Names, firms and figures are invented. It is not legal, tax or investment advice, and every deal has its own documents.',
        ],
      },
      {
        heading: 'Year four: the question',
        blocks: [
          'Northgate Partners bought Cedar Valve, a maker of industrial valves, four years ago. The buyout was financed with a bank loan and the fund’s own equity. Since then Cedar Valve has paid down a large share of that loan and its earnings have grown.',
          'Northgate’s investors, the limited partners, want distributions. A sale is possible, but the deal team believes the company will be worth more in two or three years. A partner raises the alternative on a call with the CFO: borrow against the company’s improved earnings and pay a dividend now.',
          {
            type: 'callout',
            title: 'Why the timing matters',
            text: 'Wall Street Prep notes that recaps usually come after the portfolio company has paid down a substantial portion of its original buyout debt. Debt paid down plus higher earnings is what creates room to borrow again.',
          },
        ],
      },
      {
        heading: 'Step 1: how much can the company borrow?',
        blocks: [
          'The deal team and the fund’s CFO start with debt capacity. Carta describes this as modeling how much the company can carry, often measured against EBITDA, and then modeling what the recap would do to the fund’s returns, its IRR and its multiple on invested capital.',
          'Illustrative math: Cedar Valve now earns 20 million in EBITDA and owes 40 million, or 2 times EBITDA. Lenders indicate they would lend up to about 4 times, or 80 million. Refinancing the existing 40 million and adding 40 million more would leave room, after fees, for a dividend of roughly 38 million. Figures are illustrative.',
          'The team also checks the existing loan documents. Wall Street Prep notes a recap has to be done without breaching existing debt covenants, which often means refinancing the old loan rather than borrowing on top of it.',
        ],
      },
      {
        heading: 'Step 2: the new loan',
        blocks: [
          'Cedar Valve’s CFO runs a process with lenders. Carta lists banks, private credit funds and investment banks as the usual counterparties. Term sheets arrive with different prices, amortization and covenants.',
          'The covenants matter as much as the rate. Carta gives examples: a maximum net debt to EBITDA ratio, or a fixed-charge coverage ratio. If earnings fall and the company breaches one, that can be a technical default even if every payment has been made.',
          'Northgate picks a lender that offers a little more room on the leverage covenant in exchange for a slightly higher spread. The new loan pays off the old one in full.',
        ],
      },
      {
        heading: 'Step 3: the solvency check',
        blocks: [
          'A dividend that leaves a company unable to pay its debts can be challenged later. Carta flags the risk of a fraudulent conveyance claim if the company turns out to have been insolvent after the payout, and suggests getting a third-party solvency opinion before paying the dividend.',
          'Cedar Valve’s board hires a valuation firm, which tests whether the company’s assets exceed its debts after the recap, whether it can pay its debts as they come due, and whether it is left with enough capital to run the business. The opinion comes back clean, and the board approves the dividend.',
        ],
      },
      {
        heading: 'Step 4: the payout',
        blocks: [
          'At closing, the new loan funds, the old loan is repaid and the dividend is paid to Cedar Valve’s shareholders. Carta describes the proceeds flowing to the fund and on to its limited partners under the fund’s distribution waterfall.',
          'Northgate’s investors receive cash four years in, while the fund keeps full ownership of the company. Wall Street Prep notes this earlier return can lift a fund’s IRR, because money returned sooner counts for more in that measure.',
          'Recaps are not rare. Carta cites data that over 40% of newly issued loans in the first quarter of 2024 included a dividend recap component.',
        ],
      },
      {
        heading: 'Step 5: living with more debt',
        blocks: [
          'Cedar Valve now owes twice what it did a month ago. Its interest bill is higher, and its covenants are tighter. Carta notes recaps typically have a negative effect on a company’s credit rating.',
          'This is the core criticism. Wikipedia’s summary of the debate puts it plainly: the extra debt makes a company more vulnerable to recessions and unexpected business problems. Carta cites research finding recaps raised the likelihood of bankruptcy over the following years. Wall Street Prep adds that a recap that goes wrong can also hurt the sponsor’s reputation with future investors.',
          'For Cedar Valve, the plan holds: earnings keep growing, the new loan is paid down on schedule, and Northgate sells the company three years later.',
        ],
      },
      {
        heading: 'Questions each side asks',
        blocks: [
          {
            type: 'list',
            items: [
              '**The fund:** how much does the recap add to IRR, and how much risk does it add to the eventual sale?',
              '**The lender:** what leverage and coverage covenants keep enough cushion if earnings dip?',
              '**The board:** does an independent solvency opinion support the dividend?',
              '**Management:** what does the higher interest bill mean for hiring, capital spending and bonuses?',
              '**Minority holders:** do they receive the dividend pro rata, and do their agreements give them a say?',
            ],
          },
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'Recaps run on conversations across many parties: the deal team in Slack, lenders on WhatsApp and LinkedIn, the valuation firm on Telegram. In Merger, the messaging accounts you connect sit in one inbox, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to review and approve onto the Deal Desk, with the conversation attached.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'Carta, The dividend recapitalization process for fund managers',
        href: 'https://carta.com/learn/private-funds/management/dividend-recapitalization/',
        accessed: '2026-12-09',
      },
      {
        label: 'Wall Street Prep, Dividend recap',
        href: 'https://www.wallstreetprep.com/knowledge/dividend-recap/',
        accessed: '2026-12-09',
      },
      {
        label: 'Wikipedia, Dividend recapitalization',
        href: 'https://en.wikipedia.org/wiki/Dividend_recapitalization',
        accessed: '2026-12-09',
      },
    ],
  },
  {
    slug: 'how-selling-a-company-to-an-esop-works',
    type: T.guide,
    audience: 'Business owners, advisors and lenders',
    title: 'How selling a company to an ESOP works, from feasibility study to closing',
    description:
      'Selling to an employee stock ownership plan, explained: feasibility, the trustee, the fair market value cap, seller notes, timing, costs, Section 1042 and repurchase.',
    dek: 'An owner who wants to sell to the people who built the business can sell to an ESOP, a trust that buys the shares for the employees. Here is how that sale works, step by step.',
    published: '2026-12-09',
    readMinutes: 7,
    illustrative: false,
    sections: [
      {
        heading: 'What an ESOP sale is',
        blocks: [
          'An employee stock ownership plan, or ESOP, is a retirement plan that owns company stock on behalf of employees. In an ESOP sale, the owner sells some or all of the company’s shares to a trust set up for that plan. Employees usually pay nothing themselves. Shares are allocated to their accounts over time.',
          'It is a real sale with a real price, but the buyer is unusual: a trust run by a fiduciary who must act for the employees, financed largely by the company itself.',
          'This is a general explainer of US practice. ESOP rules are detailed and the tax treatment depends on the company and the seller. It is not legal, tax or investment advice.',
        ],
      },
      {
        heading: 'Step 1: feasibility',
        blocks: [
          'The NCEO, a nonprofit that tracks employee ownership, describes the path as pre-feasibility, feasibility, design and then the transaction. The feasibility study answers the basic questions: roughly what the company is worth, how much debt it can carry, whether cash flow can repay that debt and still fund the business, and whether a C or S corporation structure fits.',
          'CBIZ calls this the go or no-go moment. Many companies stop here, because the numbers show the ESOP cannot pay the price the owner needs.',
        ],
      },
      {
        heading: 'Step 2: the trustee and the appraisal',
        blocks: [
          'The company sets up the ESOP trust and appoints a trustee. CBIZ describes the trustee as the ESOP’s independent fiduciary, hired by the company. Chase notes the trustee must act for the exclusive benefit of the participants under ERISA, the federal law that governs retirement plans.',
          'The trustee hires its own appraisal firm. This is the key difference from a normal sale: the ESOP is not allowed to pay more than fair market value. Chase notes the IRS and the Department of Labor require it, and an independent appraiser’s opinion that the ESOP is not overpaying is part of every deal.',
          {
            type: 'callout',
            title: 'Why there is no bidding war',
            text: 'The NCEO points out that an ESOP price is capped at appraised fair market value, based on what a willing financial buyer would pay. A strategic buyer may pay a premium for synergies. An ESOP cannot.',
          },
        ],
      },
      {
        heading: 'Step 3: negotiation and financing',
        blocks: [
          'The seller’s advisor and the trustee negotiate the price and terms within the appraised range. Then the money has to come from somewhere, because the trust has none of its own.',
          'PCE notes most ESOPs use a mix of bank financing and seller notes. A bank lends to the company, which lends to the trust. The owner takes the rest of the price as a **seller note**, paid over time. The NCEO notes the seller note usually carries an interest rate above senior debt levels, and sellers may also receive warrants, which let them share in the company’s growth after the sale.',
          'The company then makes tax-deductible contributions to the ESOP each year, and the ESOP uses them to repay the loans.',
          'Illustrative math: a company appraised at 20 million sells 100% to its ESOP. A bank lends 12 million and the owner takes an 8 million seller note. The owner receives 12 million at closing and the rest over the following years, with interest. Figures are illustrative.',
        ],
      },
      {
        heading: 'Step 4: closing and employee shares',
        blocks: [
          'At closing, the trust buys the shares and the company announces the ESOP to employees. Chase describes how, as the loan is repaid, shares held by the ESOP are released and allocated to employee accounts, usually in proportion to pay.',
          'Employees vest in their accounts over time, on either a cliff schedule or a graded one. BizBuySell notes unvested shares are typically forfeited when someone leaves early.',
          'Timelines vary by source. The NCEO puts a typical ESOP sale at four to six months once the owner has decided, and CBIZ at five to seven months. The NCEO compares that with a median of about 10 months from formal offer to sale in a conventional deal.',
        ],
      },
      {
        heading: 'What it costs',
        blocks: [
          'The NCEO estimates overall ESOP transaction costs typically run 2% to 4% of the transaction price, with separate fees for the feasibility study, legal work, the valuation and the trustee. Chase puts costs at about 1.5% to 2.5% for larger deals. The NCEO contrasts this with broker fees on conventional sales of generally 4% to 9% of the price.',
        ],
      },
      {
        heading: 'Tax points owners ask about',
        blocks: [
          {
            type: 'list',
            items: [
              '**Section 1042.** The NCEO notes that if the company is a C corporation at the time of sale and the ESOP buys at least 30% of the shares, the seller may be able to defer capital gains tax by reinvesting in stocks and bonds of US operating companies.',
              '**S corporations.** Chase notes an ESOP can own an S corporation, and a company wholly owned by an ESOP pays no federal income tax on its corporate income, subject to additional rules and limits.',
              '**Deduction limits.** Chase notes contributions are generally deductible up to 25% of covered payroll, with different rules for loan interest in C and S corporations.',
            ],
          },
          'Every point here has conditions. Owners work through them with their own tax advisor during the feasibility study.',
        ],
      },
      {
        heading: 'Partial sales and the repurchase obligation',
        blocks: [
          'An owner does not have to sell everything. The NCEO notes an ESOP can buy any percentage from any number of sellers, while most outside buyers want the whole company. Some owners sell 30% or more first and the rest later.',
          'The long-term cost to plan for is the **repurchase obligation**. When employees leave or retire, a private ESOP company must buy back the shares distributed to them at appraised value. Chase notes payments can be spread over up to five years, and that this liability grows over time and has to be planned for.',
        ],
      },
      {
        heading: 'Questions to ask before choosing an ESOP',
        blocks: [
          {
            type: 'list',
            items: [
              'What does the feasibility study say the company can borrow and still run well?',
              'How much of the price comes at closing, and how much as a seller note?',
              'Is the company a C or S corporation, and does Section 1042 apply?',
              'Who will serve as trustee, and who are the appraiser and counsel?',
              'How will the company fund repurchases as employees retire?',
            ],
          },
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'An ESOP sale involves the owner, the advisor, the trustee, the bank and counsel, and the conversations rarely stay in one app. In Merger, the messaging accounts you connect sit in one inbox, intros can be saved to the Rolodex linked to the message they came from, and with your own Anthropic API key Claude can flag a conversation for you to review.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'NCEO, Start here: ESOP transactions',
        href: 'https://nceo.org/article/start-here-esop-transactions',
        accessed: '2026-12-09',
      },
      {
        label: 'NCEO, Selling to an ESOP versus a conventional sale',
        href: 'https://www.nceo.org/what-is-employee-ownership/selling-to-an-esop-versus-conventional-sale',
        accessed: '2026-12-09',
      },
      {
        label: 'Chase, ESOP FAQ',
        href: 'https://www.chase.com/snippets/commercial-bank/modular/esop-faq',
        accessed: '2026-12-09',
      },
      {
        label: 'CBIZ, ESOPs explained: a practical guide for business leaders (November 7, 2025)',
        href: 'https://www.cbiz.com/insights/article/esops-explained-a-practical-guide-for-business-leaders',
        accessed: '2026-12-09',
      },
      {
        label: 'PCE Companies, The ESOP transaction process (updated February 3, 2026)',
        href: 'https://pcecompanies.com/resources/esop-transaction-process',
        accessed: '2026-12-09',
      },
      {
        label: 'BizBuySell, What is an ESOP?',
        href: 'https://www.bizbuysell.com/learning-center/article/what-is-an-esop/',
        accessed: '2026-12-09',
      },
    ],
  },
  {
    slug: 'limited-partnership-agreement-terms-explained-what-a-fund-investor-signs',
    type: T.list,
    audience: 'Fund investors, emerging managers and their advisors',
    title: 'Limited partnership agreement terms explained: what a private fund investor signs',
    description:
      'The LPA of a private equity or venture fund, explained term by term: capital calls, fund term, management fee, preferred return, carry, waterfall, clawback and key person.',
    dek: 'Every private fund runs on one long document, the limited partnership agreement. Investors who skim it tend to learn what it says the hard way. Here are the terms that decide how the money moves.',
    published: '2026-12-10',
    readMinutes: 8,
    illustrative: false,
    sections: [
      {
        heading: 'What the LPA is',
        blocks: [
          'Most private equity, venture and real estate funds are set up as limited partnerships. The manager, the general partner or GP, runs the fund. The investors, the limited partners or LPs, commit money and have limited say in day-to-day decisions. The limited partnership agreement, or LPA, is the contract between them.',
          'It sets how much each investor puts in and when, what the manager is paid, how profits are split, and what investors can do if things go wrong. ILPA, the trade body for institutional fund investors, publishes a model LPA so that investors have a standard to compare drafts against.',
          'This is a plain-language guide to the terms you will see most often. Every fund negotiates its own, and this is not legal, tax or investment advice.',
        ],
      },
      {
        heading: 'The money in',
        blocks: [
          {
            type: 'list',
            items: [
              '**Commitment.** An investor promises a total amount, but does not wire it on day one. The fund draws it down over time.',
              '**Capital calls.** When the manager needs money for a deal or for fees, it sends a call notice and investors pay their share within the stated window. Umbrex notes that the remedies for an investor who does not pay can include interest, dilution or a forced transfer of the investor’s interest, depending on the agreement and the law.',
              '**Fund term.** The life of the fund. V7 Labs describes it as typically ten years, sometimes longer, usually with extensions that need some form of approval.',
              '**Investment period.** The first few years, when the manager may make new investments. Five years is a common example (Umbrex uses it in its illustration). After that, the fund mainly manages and sells what it owns.',
            ],
          },
        ],
      },
      {
        heading: 'What the manager is paid',
        blocks: [
          {
            type: 'list',
            items: [
              '**Management fee.** An annual fee for running the fund, paid whatever the results. V7 Labs, citing Preqin, puts the market standard during the investment period at 1.5% to 2.0% of committed capital a year, stepping down afterwards to 1.0% to 1.5% of invested capital, the money actually still at work.',
              '**Fee offsets.** Managers sometimes earn other fees, for example from portfolio companies. An offset credits part of those fees against the management fee. V7 Labs notes that ILPA asks for a 100% offset, while many funds use lower percentages.',
              '**Carried interest.** The manager’s share of profits, commonly 20%. V7 Labs calls 20% carry with an 8% preferred return close to universal in buyout funds.',
              '**GP commitment.** The manager’s own money in the fund. Natixis notes the historical benchmark has been 1% of fund size, with many managers now committing more.',
            ],
          },
        ],
      },
      {
        heading: 'How profits are split: the waterfall',
        blocks: [
          'The waterfall is the order in which money coming back from investments is paid out. Umbrex sets out the usual order: investors first get their capital back, then a preferred return, then the manager’s catch-up, then the remaining profit is split.',
          {
            type: 'list',
            items: [
              '**Preferred return, or hurdle.** The return investors receive before the manager earns carry. Natixis puts it often around 7% to 8%, and V7 Labs describes 8% a year, compounded, in the ILPA model.',
              '**Catch-up.** Once the hurdle is met, the manager receives a larger share of the next profits until it has caught up to its full carry percentage. V7 Labs notes the ILPA model uses an 80% catch-up, and a 100% catch-up appears regularly.',
              '**Whole-fund vs deal-by-deal.** In a whole-fund (often called European) waterfall, investors get back all their capital and the preferred return across the whole fund before the manager takes carry. In a deal-by-deal (American) waterfall, carry can be paid as each investment is sold. Natixis reports that over 80% of buyout, growth, infrastructure, real estate and venture funds use the whole-fund structure.',
            ],
          },
          {
            type: 'callout',
            title: 'Illustrative math',
            text: 'Umbrex works a simple example. Investors put in 10 million and receive 14 million a year later, a 4 million profit. With an 8% preferred return, investors first take 800,000. With no catch-up, the manager takes 20% of the remaining 3.2 million, which is 640,000. With a 100% catch-up, the manager ends up with 20% of the whole 4 million profit, which is 800,000. Figures are illustrative.',
          },
        ],
      },
      {
        heading: 'Protections for investors',
        blocks: [
          {
            type: 'list',
            items: [
              '**Clawback.** If the manager has taken more carry than it was entitled to by the end of the fund, it must return the excess. Reinhart Boerner notes the GP clawback is usually tested once, at the end of the fund’s life, and the amount returned is generally limited to what the manager kept after taxes. Escrows and guarantees make it easier to collect.',
              '**Key person.** Names the senior people investors are backing. V7 Labs says it typically covers two to four people. The ILPA model suspends the investment period automatically if a key person event happens.',
              '**Removal.** Investors can remove the manager for cause, and in many funds without cause by a large vote. Natixis notes no-fault removal typically needs a supermajority, often 75%.',
              '**Advisory committee (LPAC).** A small group of investors that reviews conflicts of interest. V7 Labs says it typically has five to seven seats held by the largest investors, and the ILPA model requires its approval for affiliate transactions.',
              '**Side letters.** Separate agreements that give one investor particular terms. A most favored nation clause lets other investors see and elect terms granted to others, often with carve-outs.',
            ],
          },
        ],
      },
      {
        heading: 'Questions to ask before you sign',
        blocks: [
          {
            type: 'list',
            items: [
              'What does the management fee step down to after the investment period, and on what base?',
              'Is the waterfall whole-fund or deal-by-deal, and is there a carry escrow?',
              'What is the preferred return, and how does the catch-up work?',
              'How is the clawback secured, and when is it tested?',
              'Who are the key persons, and what happens automatically if one leaves?',
              'What happens if I miss a capital call?',
            ],
          },
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'Fundraising and investor relations rarely stay in one inbox: LPs on LinkedIn, co-investors on WhatsApp, the placement agent on Signal. In Merger, the messaging accounts you connect sit in one inbox, intros can be saved to the Rolodex linked to the message they came from, and with your own Anthropic API key Claude can flag a conversation for you to review.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'ILPA, Model limited partnership agreement overview (October 2019)',
        href: 'https://ilpa.org/wp-content/uploads/2019/10/ILPA-Model-LPA-Overview-October-2019.pdf',
        accessed: '2026-12-10',
      },
      {
        label: 'V7 Labs, LPA in private equity: key terms and how to review one (March 23, 2026)',
        href: 'https://www.v7labs.com/blog/lpa-private-equity',
        accessed: '2026-12-10',
      },
      {
        label: 'Natixis Investment Managers, Private capital fund terms',
        href: 'https://www.im.natixis.com/en-ch/investments/private-assets/private-assets-training-academy/private-capital-lessons/private-capital-fund-terms',
        accessed: '2026-12-10',
      },
      {
        label: 'Umbrex, Limited partnership agreement (LPA)',
        href: 'https://umbrex.com/resources/private-equity-glossary/limited-partnership-agreement/',
        accessed: '2026-12-10',
      },
      {
        label: 'Reinhart Boerner Van Deuren, General partner clawback provisions in private equity agreements',
        href: 'https://www.reinhartlaw.com/news-insights/general-partner-clawback-provisions-private-equity-agreements',
        accessed: '2026-12-10',
      },
    ],
  },
  {
    slug: 'preferred-equity-vs-mezzanine-debt-in-commercial-real-estate',
    type: T.comparison,
    audience: 'Commercial real estate sponsors, investors and brokers',
    title: 'Preferred equity vs mezzanine debt: two ways to fill the gap in a real estate deal',
    description:
      'Mezzanine debt and preferred equity both sit between the senior loan and the sponsor’s equity. How each works, what it costs, what happens in default, and illustrative math.',
    dek: 'The bank lends most of the price. The sponsor brings some cash. Between the two there is often a gap, and two kinds of capital compete to fill it.',
    published: '2026-12-10',
    readMinutes: 7,
    illustrative: false,
    sections: [
      {
        heading: 'The gap in the capital stack',
        blocks: [
          'A commercial property purchase is usually paid for in layers, called the capital stack. At the bottom, paid first and safest, is the senior mortgage. At the top, paid last and taking the first loss, is the sponsor’s common equity.',
          'Lev notes that senior lenders will often finance up to about 75% of a property’s value. If the sponsor cannot or does not want to fund the rest, something has to sit in between. The two common answers are **mezzanine debt** and **preferred equity**.',
          'Fundrise sums up the shared idea: both sit between the senior debt and common equity, both are more protected than the sponsor’s equity, and both are paid a higher return than the senior loan for taking more risk.',
          'This is a plain-language comparison. Every deal is documented differently, and this is not legal, tax or investment advice.',
        ],
      },
      {
        heading: 'Mezzanine debt',
        blocks: [
          'A mezzanine loan is a loan. It ranks behind the senior mortgage and ahead of all equity. It is usually not secured by the building itself, which the senior lender holds, but by the ownership interests in the company that owns the building.',
          'That shapes what happens in a default. Lev describes how, if things go wrong, the mezzanine lender can take control of the owning company, and with it the property, subject to the senior lender’s rights.',
          'Because two lenders now have claims, Lev notes most senior lenders require an intercreditor agreement with the mezzanine lender. It sets who can do what, and when, if the borrower runs into trouble.',
          'For the borrower, mezzanine interest is generally treated as interest expense, which Lev notes can be deductible. Tax treatment depends on the structure, so sponsors work it through with their own advisors.',
        ],
      },
      {
        heading: 'Preferred equity',
        blocks: [
          'Preferred equity is not a loan. Fundrise describes it as an equity investment in the property-owning entity. The preferred investor becomes a member of the company, with a right to be paid its return, and usually its capital back, before the sponsor.',
          'It ranks below all debt, including any mezzanine loan, and above the sponsor’s common equity. Lev notes that because it sits lower, it is usually slightly more expensive than mezzanine debt.',
          'A preferred equity investor cannot foreclose like a lender. Its protection comes from the company’s operating agreement instead. Lev describes the typical remedy: if the sponsor fails to pay or breaks the terms, the preferred investor can take over the sponsor’s control rights in the company. Preferred investors also often get a vote on major decisions.',
          'Some senior loans restrict additional borrowing. Because preferred equity is equity, not debt, it can sometimes be used where a second loan would not be allowed, though senior lenders often still want to review the terms.',
        ],
      },
      {
        heading: 'Side by side',
        blocks: [
          {
            type: 'table',
            head: ['Point', 'Mezzanine debt', 'Preferred equity'],
            rows: [
              ['What it is', 'A loan to the owner', 'An ownership stake in the owning company'],
              ['Rank', 'Behind the senior loan, ahead of all equity', 'Behind all debt, ahead of common equity'],
              ['Security', 'A pledge of the ownership interests', 'Rights in the operating agreement'],
              ['If things go wrong', 'Foreclose on the ownership interests', 'Take over the sponsor’s control rights'],
              ['Agreement with the senior lender', 'Intercreditor agreement, usually required', 'Depends on the loan; often reviewed by the senior lender'],
              ['Typical cost', 'Lev: about 10% to 15% on average for both', 'Usually slightly more than mezzanine'],
            ],
          },
        ],
      },
      {
        heading: 'Illustrative math',
        blocks: [
          'A sponsor buys an apartment building for 20 million. The senior lender lends 65%, which is 13 million. The sponsor has 4 million of equity. That leaves a 3 million gap.',
          'With mezzanine debt, a lender provides the 3 million as a loan at, say, 12% a year, which is 360,000 of interest a year, paid after the senior loan and before any cash reaches the sponsor.',
          'With preferred equity, an investor provides the same 3 million for a preferred return of, say, 13% a year, which is 390,000 a year, paid after all debt service and before the sponsor’s share. The higher rate reflects its lower rank.',
          'In both cases the sponsor’s 4 million controls a 20 million building, and in both cases the sponsor is paid last. Figures are illustrative, not a quote for any deal.',
        ],
      },
      {
        heading: 'How sponsors choose',
        blocks: [
          {
            type: 'list',
            items: [
              '**What the senior loan allows.** If the mortgage prohibits a second lien or more debt, preferred equity may be the only option.',
              '**Cost.** Both are cheaper than raising more common equity, which Lev notes can target returns above 20%. Mezzanine is usually the cheaper of the two.',
              '**Control.** Read the remedies closely. A mezzanine foreclosure and a preferred equity takeover can both remove the sponsor from the deal.',
              '**Tax and accounting.** Interest and preferred returns are treated differently. The structure decides, and it is worth getting advice before signing.',
            ],
          },
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'Filling the gap in a capital stack means talking to senior lenders, mezzanine funds and preferred equity investors at the same time, usually across several apps. In Merger, the messaging accounts you connect sit in one inbox, intros can be saved to the Rolodex linked to the message they came from, and with your own Anthropic API key Claude can flag a conversation for you to review.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'Fundrise, Mezzanine debt vs preferred equity',
        href: 'https://fundrise.com/glossary/mezzanine-debt-vs-preferred-equity',
        accessed: '2026-12-10',
      },
      {
        label: 'Lev, Preferred equity vs mezzanine debt (April 2, 2024)',
        href: 'https://www.lev.com/blog/preferred-equity-vs-mezzanine-debt',
        accessed: '2026-12-10',
      },
    ],
  },
  // ── 2026-12-11 ───────────────────────────────────────────────────────────
  {
    slug: 'receivership-sale-walkthrough-buying-a-property-from-a-court-appointed-receiver',
    type: T.useCase,
    audience: 'Commercial real estate investors, lenders and brokers',
    title: 'Buying a building from a court-appointed receiver, step by step',
    description:
      'An illustrative receivership sale walkthrough: why a receiver is appointed, how the court approves the sale, what as-is really means, and where title work matters. With sources.',
    dek: 'The owner defaulted, the lender went to court, and a neutral officer now runs the building. A buyer can still purchase it, but the seller is not the owner and the judge has the last word.',
    published: '2026-12-11',
    readMinutes: 7,
    illustrative: true,
    sections: [
      {
        heading: 'What a receiver is',
        blocks: [
          'When a commercial property owner defaults on a loan, foreclosure is not the only path. A lender can ask a court to appoint a receiver. The Buchalter overview on Lexis describes a receiver as a court-appointed officer who acts as a neutral to manage assets. MultiHousing News notes the appointment comes at the request of a party in a pending court action, often the lender, under the loan documents and state law.',
          'The receiver reports to the judge, not to the owner or the lender. Its first job is usually to stabilize the property: collect rents, pay bills, fix what is urgent. First American describes the appeal for lenders as a quicker, cheaper alternative to foreclosure that keeps the property generating income and protected from deterioration.',
          'Sometimes the court also lets the receiver sell. That is the deal this walkthrough follows. It is an illustrative composite. Names, firms and figures are invented, rules differ by state and by court, and nothing here is legal advice.',
        ],
      },
      {
        heading: 'The building',
        blocks: [
          'Ridgeline Flats is a 48-unit apartment building whose owner stopped paying its mortgage after a refinance fell through. The lender filed suit and asked the court to appoint a receiver. The judge appointed Carla Benton, a receiver who handles distressed multifamily properties.',
          'For the first months Carla does what receivers do. She takes over the rent roll, replaces a failing boiler, catches up on insurance and reports to the court. Occupancy steadies. The lender, the owner and a junior lienholder all agree that a sale is the cleanest way out.',
          'Theo Marsh, a buyer who owns a handful of older apartment buildings, hears about Ridgeline from a broker in a WhatsApp group: "Receiver sale. 48 units. Court approval required. Offers due in three weeks."',
        ],
      },
      {
        heading: 'How the sale moves',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'The receiver asks the court for permission to sell',
                text: 'MultiHousing News describes the receiver filing a request for an order allowing the sale. The parties to the lawsuit are notified of the hearing, and the judge can grant or deny it. First American notes the order should give the receiver clear authority to market and sell the property.',
              },
              {
                title: 'The property is marketed',
                text: 'The receiver can sell directly or hire a broker. Carla hires one, who sends out a teaser and offering package and runs a short bid process.',
              },
              {
                title: 'A purchase agreement, subject to the court',
                text: 'Theo wins. His purchase and sale agreement says it is subject to court approval. MultiHousing News notes the receiver should return to court as soon as possible with the signed agreement.',
              },
              {
                title: 'The court confirms the sale',
                text: 'The judge enters an order approving the sale. The Buchalter overview describes such sales being completed by a court order selling the property as is, where is.',
              },
              {
                title: 'Closing, then the receiver leaves',
                text: 'Escrow closes under the court order and the receiver signs the deed. Afterwards the receiver winds up the estate and is discharged.',
              },
            ],
          },
        ],
      },
      {
        heading: 'What as is really means',
        blocks: [
          'In an ordinary sale, the seller makes representations about the property: the rent roll is accurate, there is no undisclosed litigation, the systems work. A receiver usually makes none of them. MultiHousing News calls the receiver’s purchase agreement one-sided, with no representations or warranties offered, because the receiver signs the deed only by court order and did not run the building before the appointment.',
          'For Theo that changes diligence. He cannot rely on a seller’s promises, and there will be no one to sue later: once the estate is closed, he is effectively buying from an entity that no longer exists. Receivers also generally enjoy quasi-judicial immunity for court-supervised duties, according to the Buchalter overview.',
          {
            type: 'list',
            items: [
              '**He verifies the rent roll himself**, unit by unit, against leases and bank deposits.',
              '**He orders his own inspections**, including the roof and the replaced boiler.',
              '**He asks what the receiver actually knows.** MultiHousing News warns that a receiver may not have the history to know what should be disclosed.',
              '**He prices the uncertainty in.** Less information usually means a lower price or a larger contingency budget.',
            ],
          },
        ],
      },
      {
        heading: 'Title comes first',
        blocks: [
          'The hardest part of a receiver sale is often the deed and the title policy. MultiHousing News puts it plainly: the buyer’s first call should be to the title company.',
          'First American suggests asking whether the property is under water and whether there are junior liens, and notes the sale order may need the consent of the lender, the borrower and junior lienholders, with the borrower’s waiver of appeal and redemption rights where the law allows.',
          'Theo’s title company reviews the appointment order, the sale order and the lien search before he releases his deposit from contingency. The junior lienholder’s consent is in the order. The title company agrees to insure.',
          {
            type: 'callout',
            title: 'Questions for the title company',
            text: 'Does the order clearly authorize this sale? Which liens does the order address, and which survive? Have the owner and lienholders consented or been heard? Will you insure based on this order?',
          },
        ],
      },
      {
        heading: 'Why buyers accept the trade-off',
        blocks: [
          'Receiver sales can be slower and less certain than a normal sale. MultiHousing News warns of re-trades and deals falling out of escrow. A judge can say no.',
          'The other side is access. Distressed properties sold through a receiver may never reach the open market as an ordinary listing, and a receiver’s first months often leave the building in better operating shape than the owner did. First American also notes that a lender may let a buyer assume a modified version of the defaulted loan, which can matter when new financing is expensive.',
          'Theo closes on Ridgeline about two months after his offer was accepted. Every deal and every court moves at its own pace, and buyers in these sales generally work with counsel who knows the receivership law of that state.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'A receiver sale involves the receiver, the broker, the lender’s counsel, your title officer and your own lawyer, and the first word often arrives in a group chat. In Merger, the messaging accounts you connect sit in one inbox, introductions can be saved to the Rolodex linked to the message they came from, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to review.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'Buchalter (Richard P. Ormond) via LexisNexis, Receivership in real estate transactions (June 10, 2021)',
        href: 'https://www.lexisnexis.com/community/amp-insights/119/receivership-in-real-estate-transactions',
        accessed: '2026-12-11',
      },
      {
        label: 'First American, The benefit of buying real estate in receivership',
        href: 'https://blog.firstam.com/commercial/the-benefit-of-buying-real-estate-in-receivership',
        accessed: '2026-12-11',
      },
      {
        label: 'MultiHousing News, Receivers: the new link to buying distressed properties (March 17, 2011)',
        href: 'https://www.multihousingnews.com/receivers-the-new-link-to-buying-distressed-properties/',
        accessed: '2026-12-11',
      },
    ],
  },
  {
    slug: 'how-a-loan-commitment-letter-works-from-term-sheet-to-closing',
    type: T.guide,
    audience: 'Business buyers, real estate investors and borrowers',
    title: 'How a loan commitment letter works, from term sheet to closing',
    description:
      'A term sheet is a conversation. A commitment letter is a promise, with conditions. What each contains, what binds whom, what expires, and what borrowers negotiate. With sources.',
    dek: 'Every financed deal reaches the moment a seller asks whether the money is real. The honest answer depends on which lender document you hold.',
    published: '2026-12-11',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'Two documents that look alike',
        blocks: [
          'When you borrow to buy a business or a building, the lender usually sends two documents at different times. Both list the loan amount, the rate and the term. They mean very different things.',
          'A **term sheet** comes early. Poyner Spruill describes it as a summary of the main business terms and possible options for a prospective financing, under which the parties are generally under no financial or legal obligation. Wealth Management calls it a non-binding representation of the negotiated terms.',
          'A **commitment letter** comes after the lender has underwritten the loan and its credit committee has approved it. Poyner Spruill describes it as creating a binding agreement on the part of the lender to make the loan on the stated terms. BizBuySell adds the important qualifier: binding, provided all stated conditions are met.',
          'This guide is general information. Loan documents vary by lender and by deal, and none of this is legal or financial advice.',
        ],
      },
      {
        heading: 'Side by side',
        blocks: [
          {
            type: 'table',
            head: ['Point', 'Term sheet', 'Commitment letter'],
            rows: [
              ['When', 'Early, before full underwriting', 'After underwriting and credit approval'],
              ['Binding?', 'Generally no', 'Yes for the lender, subject to its conditions'],
              ['Detail', 'Main business terms and options', 'Final terms, conditions, deadlines and fees'],
              ['Deadline', 'Often none', 'An accept-by date and a close-by date'],
              ['Money from the borrower', 'Sometimes a deposit to start underwriting', 'Often non-refundable fees or deposits, plus lender costs'],
            ],
          },
        ],
      },
      {
        heading: 'How a loan moves from one to the other',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'Term sheet',
                text: 'The lender outlines amount, rate, term, collateral and guarantees. You compare it with other lenders and pick one.',
              },
              {
                title: 'Application and underwriting',
                text: 'You submit financial statements, tax returns, the purchase agreement and anything else the lender asks for. The lender orders third-party reports such as an appraisal.',
              },
              {
                title: 'Credit approval',
                text: 'The loan goes to the lender’s committee. For SBA loans, BizBuySell says the commitment letter typically arrives four to six weeks after a complete application.',
              },
              {
                title: 'Commitment letter',
                text: 'The lender issues its commitment. You sign and return it by the accept-by date, often with a fee or deposit.',
              },
              {
                title: 'Conditions and closing',
                text: 'You satisfy each condition, the lawyers draft the loan documents, and the loan funds before the close-by date.',
              },
            ],
          },
        ],
      },
      {
        heading: 'What a commitment letter contains',
        blocks: [
          {
            type: 'list',
            items: [
              '**The economics.** Loan amount, interest rate, fixed or variable, repayment terms and amortization, as BizBuySell lists them.',
              '**Collateral and guarantees.** What secures the loan and who personally stands behind it.',
              '**Conditions precedent.** What must happen before the lender funds. Poyner Spruill gives examples such as receipt and approval of third-party appraisals.',
              '**No material adverse change.** If the business or property gets materially worse before closing, the lender can step back.',
              '**Deadlines.** Poyner Spruill describes an accept-by date and a close-by date, after which the commitment expires.',
              '**Costs.** The borrower generally reimburses the lender’s out-of-pocket expenses, and may owe a break-up fee if the loan does not close.',
            ],
          },
        ],
      },
      {
        heading: 'Binding, with a catch',
        blocks: [
          'A commitment letter binds the lender only as far as its conditions are met. BizBuySell says the lender is obligated to disburse funds only if every condition listed in the letter is met, and may withdraw the offer if conditions are not satisfied or if material changes occur.',
          'That is why a buyer who says “we have a commitment” should be able to answer the next question: what conditions are still open? An appraisal that has not come back, a lease that has not been assigned or a missing environmental report can each stop the money.',
          {
            type: 'callout',
            title: 'For sellers and brokers',
            text: 'A term sheet tells you a lender is interested. A signed commitment letter with a short list of open conditions and a close-by date after your closing date tells you much more. Ask to see which one the buyer holds.',
          },
        ],
      },
      {
        heading: 'What borrowers negotiate',
        blocks: [
          'Wealth Management makes the point that a borrower’s negotiating position is strongest at the commitment stage, before the deposit is paid and the clock is running, and that commitments are generally one-sided in favor of the lender. Items worth reading closely:',
          {
            type: 'list',
            items: [
              '**Fees.** Whether each fee and deposit is refundable or not, and in which situations.',
              '**Conditions.** Whether each one is realistic, and within your control, before the close-by date.',
              '**Deadlines.** Whether the close-by date leaves room for the purchase agreement’s own timeline, and how an extension works.',
              '**Prepayment.** Whether you can repay early, and at what cost.',
              '**Recourse carve-outs.** On non-recourse loans, the “bad boy” events that make the borrower personally liable.',
              '**Transfers.** Whether ownership can change without the lender’s consent.',
            ],
          },
          'Lining up the dates matters most. The purchase agreement’s financing contingency, the commitment’s close-by date and the outside date for closing should all fit together.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'Financing a deal means keeping lenders, the seller, the broker and counsel moving at the same time, often across several apps. In Merger, the messaging accounts you connect sit in one inbox, introductions can be saved to the Rolodex linked to the message they came from, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to review.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'Poyner Spruill, A refresher on term sheets and commitment letters (August 13, 2015)',
        href: 'https://www.poynerspruill.com/thought-leadership/a-refresher-on-term-sheets-and-commitment-letters/',
        accessed: '2026-12-11',
      },
      {
        label: 'WealthManagement.com, Negotiating loan commitments from the borrower’s perspective (July 20, 2015)',
        href: 'https://www.wealthmanagement.com/investing-strategies/negotiating-loan-commitments-from-the-borrower-s-perspective',
        accessed: '2026-12-11',
      },
      {
        label: 'BizBuySell, SBA commitment letter',
        href: 'https://www.bizbuysell.com/learning-center/article/sba-commitment-letter/',
        accessed: '2026-12-11',
      },
    ],
  },
  // ── 2026-12-12 ───────────────────────────────────────────────────────────
  {
    slug: 'private-placement-memorandum-sections-explained-what-a-syndication-investor-reads',
    type: T.list,
    audience: 'Real estate syndication investors, sponsors and fund managers',
    title: 'Private placement memorandum sections explained: what a syndication investor should read',
    description:
      'A private placement memorandum, section by section: offering terms, risk factors, use of proceeds, the sponsor, fees, the waterfall, transfer limits and the subscription documents.',
    dek: 'Before you wire money into a private real estate deal or fund, you are handed a long document called a PPM. Most investors skim it. Here is what each section is for, and which ones to read twice.',
    published: '2026-12-12',
    readMinutes: 7,
    illustrative: false,
    sections: [
      {
        heading: 'What a PPM is',
        blocks: [
          'A private placement memorandum, or PPM, is the disclosure document a sponsor gives investors when it raises money privately instead of through a public offering. Carta describes it as a legal disclosure document provided to prospective investors when a company or fund raises capital through a private securities offering. It is not filed with the SEC. The offering relies on an exemption from registration, most commonly Regulation D.',
          'In real estate syndications, the PPM is usually prepared by a securities attorney and handed to investors by the sponsor, as Alina Trigub describes it on BiggerPockets. It sits alongside the operating agreement and the subscription agreement, and together they decide what you own and what you can do with it.',
          'Is a PPM required? Not always. Carta notes it is not mandated by law for every private offering but is the industry standard. One case where formal disclosure matters is a Rule 506(b) offering that admits non-accredited investors: the SEC says those investors must receive disclosure documents that are generally the same as those used in registered offerings, including financial statements.',
          'This is a plain-language guide to the sections you will see. Every document is different, and none of this is legal, tax or investment advice.',
        ],
      },
      {
        heading: 'The sections, in the order you usually meet them',
        blocks: [
          {
            type: 'list',
            items: [
              '**Introduction and summary of the offering.** One or two pages that say what is being sold, to whom, the minimum investment and the target raise. Read it first, then check that the rest of the document matches it.',
              '**Offering terms.** The economics of the security you are buying. BiggerPockets lists items such as liquidation and conversion rights and voting rights. For a fund, Carta adds target fund size, investment minimums, management fees and carried interest, fund term and key person clauses.',
              '**Risk factors.** Usually the longest section. Carta lists market, strategy, liquidity and key person risk among the usual categories. Much of it is standard language, but the deal-specific risks are often buried in the middle: a tenant concentration, a loan that matures in two years, a property that needs a large renovation.',
              '**Description of the company and management.** Who the sponsor is, its track record, and who makes decisions. This is where to look for the people you are actually backing.',
              '**Use of proceeds.** Where every dollar raised goes: purchase price, closing costs, reserves, renovation budget, and fees paid to the sponsor. Add up the fee lines yourself.',
              '**Description of the securities.** What kind of interest you get, for example membership units in an LLC, and what rights come with it.',
              '**Subscription procedures.** How to invest: completing the subscription agreement, confirming that you qualify, and wiring funds. Carta notes the PPM also defines the criteria for eligible investors.',
              '**Exhibits.** BiggerPockets lists what often sits at the back: investment contracts, the pro forma and projected returns, financial statements, the issuer’s organizational documents and licenses. The operating agreement is usually here, and it controls if the summary and the agreement disagree.',
            ],
          },
        ],
      },
      {
        heading: 'Fees: read them in one place',
        blocks: [
          'Sponsor compensation is often spread across several sections: an acquisition fee in the use of proceeds, an asset management fee in the offering terms, a disposition fee in the operating agreement. BiggerPockets names acquisition, asset management and disposition fees as the ones to look for, and suggests checking that what the sponsor tells you matches the PPM.',
          'A useful exercise is to list every fee on one page: what it is, what it is calculated on, and when it is paid. Then compare the total with the profit split. A deal with modest fees and a large share of profit for the sponsor is a different bet from one with large fees and a small profit share, even if the projected returns look the same.',
        ],
      },
      {
        heading: 'The waterfall: how profit is split',
        blocks: [
          'The distribution waterfall decides who is paid first. BiggerPockets describes the usual order: investors get their principal back, then any preferred return that has built up, and then the remaining profit is split, often with a split that changes once a certain IRR is reached. Carta notes that a fund’s PPM sets out its waterfall too.',
          {
            type: 'callout',
            title: 'Illustrative math',
            text: 'A syndication raises 5 million with an 8% preferred return and a 70/30 split above it. If the building sells and returns 7 million in total, investors first get their 5 million back plus any unpaid preferred return. The rest is split 70% to investors and 30% to the sponsor. Change the split to 80/20 and the investors keep 80% of that remainder instead of 70%. Figures are illustrative, and real waterfalls often have more tiers.',
          },
        ],
      },
      {
        heading: 'Transfer limits and liability',
        blocks: [
          {
            type: 'list',
            items: [
              '**You usually cannot sell when you want to.** BiggerPockets puts it plainly: after you sign, you need the sponsor’s permission to sell your shares. Securities sold in a private offering are also restricted under federal securities law. Plan on holding for the full projected term, and longer.',
              '**Sponsor liability and indemnification.** The operating agreement often limits when the sponsor can be held liable and requires the company to cover the sponsor’s legal costs in many situations. BiggerPockets suggests making sure you understand this before you invest.',
              '**Conflicts of interest.** If the sponsor or its affiliates also manage the property, lend to the deal or earn brokerage fees, the document should say so. Read what it discloses and how those fees are set.',
            ],
          },
        ],
      },
      {
        heading: 'Questions to answer before you sign',
        blocks: [
          {
            type: 'list',
            items: [
              'What is the total of all fees, and when is each one paid?',
              'How is profit split, and at what return does the split change?',
              'Can I sell my interest, and with whose permission?',
              'What happens if the sponsor needs more money: a capital call, dilution, or a new loan?',
              'Which document controls if the summary and the operating agreement disagree?',
              'Have I had my own advisor read the operating agreement?',
            ],
          },
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'A raise runs on conversations: investors asking questions on WhatsApp and LinkedIn, the attorney on Signal, a co-sponsor on Slack. In Merger, the messaging accounts you connect sit in one inbox, introductions can be saved to the Rolodex linked to the message they came from, and with your own Anthropic API key Claude can flag a conversation for you to review.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'Carta, The private placement memorandum, explained',
        href: 'https://carta.com/learn/private-funds/management/ppm/',
        accessed: '2026-12-12',
      },
      {
        label: 'BiggerPockets, Interpreting the private placement memorandum (Alina Trigub)',
        href: 'https://www.biggerpockets.com/member-blogs/10850/blog_posts/87614-interpreting-the-private-placement-memorandum-ppm',
        accessed: '2026-12-12',
      },
      {
        label: 'U.S. Securities and Exchange Commission, Private placements: Rule 506(b)',
        href: 'https://www.sec.gov/resources-small-businesses/exempt-offerings/private-placements-rule-506b',
        accessed: '2026-12-12',
      },
    ],
  },
  {
    slug: 'minority-vs-majority-recapitalization-selling-part-of-a-company-to-private-equity',
    type: T.comparison,
    audience: 'Founders, business owners, M&A advisors and investors',
    title: 'Minority vs majority recapitalization: two ways to sell part of a company to private equity',
    description:
      'A recapitalization lets an owner take cash out without selling everything. How a minority and a majority recap differ on stake, control, cash today and the second bite, with illustrative math.',
    dek: 'An owner wants some money off the table but is not ready to walk away. Private equity offers two versions of the same idea. The difference is who runs the company afterwards.',
    published: '2026-12-12',
    readMinutes: 7,
    illustrative: false,
    sections: [
      {
        heading: 'What a recap is',
        blocks: [
          'In a full sale, the owner sells the whole company and leaves, sometimes after a transition period. A recapitalization is a partial sale. Vista Point Advisors describes it as a founder exchanging a portion of their equity in a business for cash, instead of for new capital that goes onto the balance sheet. The only difference between a minority and a majority recap, it says, is how much equity you sell: less or more than 50%.',
          'That one line decides almost everything else: who controls the board, how much cash the owner takes today, and how much is left for a later sale.',
          'This is a plain-language comparison. Every deal is negotiated, tax treatment depends on the structure, and nothing here is legal, tax or investment advice.',
        ],
      },
      {
        heading: 'Minority recapitalization',
        blocks: [
          'In a minority recap the investor buys less than half. Flippa says the stake most commonly lies somewhere between 20% and 49%, and Clearly Acquired gives the same range.',
          'The owner keeps control of the business. That does not mean the investor is silent. Clearly Acquired notes that the investor usually receives board seats or observer rights, and can veto specified decisions on financing, equity or the direction of the business. Brown Brothers Harriman, which makes minority investments itself, says those consent rights are typically not about routine day-to-day operating decisions.',
          'The deal can also bring in money for the company itself, not just for the owner. Flippa notes the proceeds can be used for shareholder liquidity, for growth, or both.',
        ],
      },
      {
        heading: 'Majority recapitalization',
        blocks: [
          'In a majority recap the investor buys more than half and takes control. Clearly Acquired describes the investor usually controlling the board and appointing a majority of directors, while the owner may stay on as CEO and keep a minority stake, known as rollover equity.',
          'The owner takes more cash up front and gives up control in exchange. Brown Brothers Harriman notes that majority recaps can solve several needs at once but often involve ceding control and meaningful use of debt.',
          'The rollover is the point. Vista Point Advisors notes the investor will have its own exit in mind three to seven years later, and at that sale the owner can sell some or all of the remaining stake. It calls this the second bite of the apple, and says it can be even bigger than the first.',
        ],
      },
      {
        heading: 'Side by side',
        blocks: [
          {
            type: 'table',
            head: ['Point', 'Minority recap', 'Majority recap'],
            rows: [
              ['Stake sold', 'Under 50%, commonly 20% to 49%', 'Over 50%'],
              ['Who controls the board', 'Owner, with investor seats or observers', 'Investor, owner may keep a seat'],
              ['Investor protections', 'Consent rights on specified decisions', 'Control, plus drag-along rights in many deals'],
              ['Cash to the owner today', 'Less', 'More'],
              ['What the owner keeps', 'Most of the equity and control', 'Rollover equity for a second sale'],
              ['Later exit', 'Owner and investor agree on timing', 'Investor usually decides, often 3 to 7 years out'],
            ],
          },
        ],
      },
      {
        heading: 'Illustrative math',
        blocks: [
          'An owner has a company worth 40 million in equity value. To keep it simple, ignore debt, fees, taxes and any preferred terms.',
          {
            type: 'list',
            items: [
              '**Full sale today.** The owner receives 40 million and is done.',
              '**Majority recap.** The investor buys 70% for 28 million. The owner rolls 30%, worth 12 million on paper. Five years later the company sells for 80 million, and the owner’s 30% brings 24 million. Total: 52 million, of which 28 million arrived on day one.',
              '**Minority recap.** The investor buys 30% for 12 million. The owner keeps 70% and control. At the same 80 million sale, the owner’s 70% brings 56 million. Total: 68 million, but only 12 million arrived on day one, and more of the outcome depends on the company actually doubling.',
            ],
          },
          'If the company does not grow, the order flips: the full sale or the majority recap leaves the owner with more certain money. Clearly Acquired suggests modeling three-, five- and seven-year cases with different valuations, debt levels and preference terms before choosing. Figures are illustrative.',
        ],
      },
      {
        heading: 'Where the cash goes, and what to read',
        blocks: [
          'Clearly Acquired draws a useful line. Primary capital funds the business. Secondary capital pays existing shareholders and does not add cash to the company. Many recaps mix the two, so ask how much of the headline number reaches you and how much stays in the company.',
          {
            type: 'list',
            items: [
              '**Consent rights.** In a minority deal, list exactly which decisions need the investor’s approval.',
              '**Board composition.** Who appoints whom, and what happens if you step back from the CEO role.',
              '**Drag-along.** Clearly Acquired notes a majority sponsor may be able to require rollover holders to join its sale.',
              '**Preferences on the rollover.** Whether your rolled equity ranks equally with the investor’s, or behind it.',
              '**Debt.** How much the deal borrows, because debt repaid at exit comes out before your second bite.',
            ],
          },
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'A recap process means weeks of conversations with advisors, investors, lenders and lawyers, often in several apps at once. In Merger, the messaging accounts you connect sit in one inbox, introductions can be saved to the Rolodex linked to the message they came from, and with your own Anthropic API key Claude can flag a conversation for you to review.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'Flippa, Minority and majority recaps (updated November 28, 2025)',
        href: 'https://flippa.com/blog/minority-and-majority-recaps/',
        accessed: '2026-12-12',
      },
      {
        label: 'Vista Point Advisors, Minority and majority recapitalization',
        href: 'https://vistapointadvisors.com/news/minority-majority-recapitalization',
        accessed: '2026-12-12',
      },
      {
        label: 'Clearly Acquired, Minority recap vs majority recap (October 2026)',
        href: 'https://www.clearlyacquired.com/blog/minority-recap-vs-majority-recap',
        accessed: '2026-12-12',
      },
      {
        label: 'Brown Brothers Harriman, When taking capital doesn’t mean selling (October 27, 2026)',
        href: 'https://www.bbh.com/us/en/insights/capital-partners-insights/when-taking-capital-doesnt-mean-selling.html',
        accessed: '2026-12-12',
      },
    ],
  },
  // ── 2026-12-13 ───────────────────────────────────────────────────────────
  {
    slug: 'franchise-resale-walkthrough-buying-an-existing-franchise-location',
    type: T.useCase,
    audience: 'Business buyers, franchisees and business brokers',
    title: 'Buying an existing franchise location, step by step',
    description:
      'An illustrative franchise resale walkthrough: the transfer clause, franchisor approval and right of first refusal, the transfer fee, the new agreement and the seller’s release. With sources.',
    dek: 'A franchise resale has three parties, not two. The seller and the buyer can agree on everything and still need a yes from the brand.',
    published: '2026-12-13',
    readMinutes: 7,
    illustrative: true,
    sections: [
      {
        heading: 'Why a resale is different',
        blocks: [
          'Buying an existing franchise location looks like any small business purchase: a seller, a buyer, a price, a closing. The difference is the franchise agreement. It belongs to the seller, but its terms bind the location, and almost every franchise agreement says the seller cannot transfer the business without the franchisor’s consent.',
          'Franchising.com, in a piece on franchise transfers, puts the risk plainly: a transfer that does not follow the agreement is typically treated as an event of default, without any opportunity to cure. So the franchisor is a third party at the table from the first conversation.',
          'This walkthrough follows one resale. It is an illustrative composite. Names, brands and figures are invented, every franchise system has its own rules, and nothing here is legal or financial advice.',
        ],
      },
      {
        heading: 'The location',
        blocks: [
          'Nora Pike has owned a home-cleaning franchise territory for nine years. She wants to retire. Her broker lists the business, and within a few weeks Sam Ortiz, a former operations manager who has been looking for a business to buy, messages the broker on LinkedIn: "Interested in the cleaning territory. Can I see the last three years?"',
          'Sam likes what a resale offers. BizBuySell lists the usual advantages over opening a new unit: an existing customer base, the potential for immediate cash flow, trained staff already in place and historical financials to review. A new unit, by contrast, starts from zero customers and has a ramp-up period before it is profitable.',
          'The trade-offs are real too. BizBuySell notes a higher upfront cost than a new location, ongoing royalties, possible transfer fees, and the chance that equipment or the facility no longer meets current franchise standards.',
        ],
      },
      {
        heading: 'How the resale moves',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'Read the transfer clause first',
                text: 'Before pricing anything, Nora’s broker pulls the transfer section of her franchise agreement. BizBuySell suggests sellers check for a minimum price, a minimum ownership period and whether the franchisor has a right of first refusal.',
              },
              {
                title: 'Sam reviews the books and the brand',
                text: 'BizBuySell recommends looking at at least three years of financial statements. Sam also reads the franchisor’s current Franchise Disclosure Document, because he will sign a new franchise agreement, not simply take over Nora’s.',
              },
              {
                title: 'A purchase agreement, subject to approval',
                text: 'Nora and Sam agree on a price and sign a purchase agreement that says closing depends on the franchisor approving Sam and the transfer.',
              },
              {
                title: 'The franchisor reviews the buyer',
                text: 'Sam applies to the franchisor like any new franchisee: background, experience, finances. The franchisor can also decide whether to use its right of first refusal.',
              },
              {
                title: 'Closing',
                text: 'With approval in hand, Sam signs the franchise agreement, Nora signs her release, the transfer fee is paid, and the business changes hands.',
              },
            ],
          },
        ],
      },
      {
        heading: 'The franchisor’s two levers',
        blocks: [
          '**Consent.** Franchise agreements set the standard the franchisor uses to approve a buyer. A 2014 ABA Forum on Franchising paper on transfers describes the range, from complete discretion to consent that may not be unreasonably withheld, the most common form, to approval of anyone comparably qualified to existing franchisees. Some states also limit what a franchisor can demand. The same paper cites Iowa, where a franchisor may impose a reasonable training program and may not require a release broader than the one it gives.',
          '**Right of first refusal.** Many agreements let the franchisor buy the location itself on the same terms the buyer offered. In a typical clause the franchisor gets a short window after notice of the offer to decide. If it passes, the seller may close with that buyer on those terms. If the terms change, it can count as a new offer, and the clock starts again.',
          'For Sam the right of first refusal is a timing risk more than a pricing one. Until the window closes, he knows the deal could go to the brand instead of him. He and Nora put the notice date and the response deadline in the purchase agreement so neither of them is guessing.',
        ],
      },
      {
        heading: 'What the transfer costs, and what the buyer signs',
        blocks: [
          {
            type: 'list',
            items: [
              '**A transfer fee.** Franchise Management For Dummies describes it as usually a percentage of the existing franchise fee or a set amount. The FDD discloses it, and the ABA paper notes it is often meant to cover the franchisor’s costs of reviewing the buyer, preparing documents and training.',
              '**The current franchise agreement.** The same Dummies chapter notes franchisors typically require new franchisees to sign the then-current form of agreement. Royalty rates, territory and renewal terms can differ from what the seller had.',
              '**A term that may be shorter.** Some franchisors let a buyer take over only the remaining years of the seller’s term; others grant a full new term. Sam checks that the remaining term is long enough to earn back what he is paying.',
              '**Training.** The buyer usually has to complete the franchisor’s training before or soon after closing.',
              '**Upgrades.** A transfer is a common time for a franchisor to require a remodel or new equipment to meet current standards. Buyers and sellers often handle that cost in the price.',
            ],
          },
          {
            type: 'callout',
            title: 'A note on disclosure',
            text: 'Under the FTC Franchise Rule, a transfer by an existing franchisee is generally not a sale of a franchise unless the franchisor is significantly involved, and simply approving or disapproving the transfer is not significant involvement. Many franchisors still give the buyer a current FDD. Ask for it.',
          },
        ],
      },
      {
        heading: 'Paying for it',
        blocks: [
          'BizBuySell notes that resale buyers often use an SBA loan, and some negotiate seller financing if the current owner agrees. Sam does both: a bank loan for most of the price and a small note from Nora.',
          'One detail catches many sellers out. If the seller has an existing business loan, the ABA paper notes that loan agreements often treat a change of control as a default, so the lender has to consent unless the loan is paid off at closing. Nora’s broker asks her lender for a payoff letter early.',
          'The seller’s release is the last negotiation. Franchisors commonly ask the departing franchisee to sign a general release of claims as a condition of consent. Nora’s attorney asks for a carve-out for anything that happens after closing, one of the compromises the ABA paper describes.',
        ],
      },
      {
        heading: 'What Sam checks before he signs',
        blocks: [
          {
            type: 'list',
            items: [
              '**Three years of the location’s numbers**, tied to bank statements and royalty reports.',
              '**The transfer clause**, including the consent standard and any right of first refusal deadline.',
              '**The current FDD and franchise agreement** he will sign, compared line by line with the seller’s.',
              '**The transfer fee, training and any required upgrades**, written into the purchase agreement.',
              '**How many years are left** on the term he is buying, and the renewal conditions.',
            ],
          },
          'Sam closes about three months after his first message to the broker. Every franchise system moves at its own pace, and buyers and sellers in these deals generally work with a franchise attorney who reads both agreements.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'A resale runs through the seller, the broker, the franchisor’s development team, a lender and two attorneys, and much of it happens in messages. In Merger, the messaging accounts you connect sit in one inbox, introductions can be saved to the Rolodex linked to the message they came from, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to review.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'BizBuySell, Franchise resale vs. new franchise',
        href: 'https://www.bizbuysell.com/learning-center/franchises/franchise-resale-vs-new-franchise/',
        accessed: '2026-12-13',
      },
      {
        label: 'BizBuySell, How to sell a franchise business',
        href: 'https://www.bizbuysell.com/learning-center/franchises/how-to-sell-franchise-business/',
        accessed: '2026-12-13',
      },
      {
        label: 'Franchise Management For Dummies, Buying an existing franchise',
        href: 'https://www.dummies.com/article/business-careers-money/careers/franchise-management/buy-existing-franchise-243623',
        accessed: '2026-12-13',
      },
      {
        label: 'Beyer and Truby, Fundamentals 201: Transfers, ABA Forum on Franchising (2014)',
        href: 'https://www.quarles.com/media/publication/77_2014-ABA-Forum-on-Franchising-FINAL-PAPER-by-David-Beyer-and-Phyllis-Truby-Fundamentals-201-Tran.pdf',
        accessed: '2026-12-13',
      },
      {
        label: 'Franchising.com, A successful handoff: smart business transfers protect buyers and sellers',
        href: 'https://www.franchising.com/articles/20261127_a_successful_handoff_smart_business_transfers_protect_buyers_and_seller.html',
        accessed: '2026-12-13',
      },
    ],
  },
  {
    slug: 'how-disclosure-schedules-work-in-a-business-purchase-agreement',
    type: T.guide,
    audience: 'Business sellers, buyers, brokers and M&A advisors',
    title: 'How disclosure schedules work in a business purchase agreement',
    description:
      'The reps say what is true about the business. The disclosure schedules say what is not, and list what the reps ask for. How they work, who writes them, and where they go wrong. With sources.',
    dek: 'Half of a purchase agreement is promises about the company. The schedules attached to it decide which of those promises the seller actually made.',
    published: '2026-12-13',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'What they are',
        blocks: [
          'Pillsbury, writing on JD Supra, estimates that about half of a purchase agreement is representations and warranties: statements by the seller about the company. There is no litigation. The financial statements are accurate. The material contracts are listed. The company owns its intellectual property.',
          'Real businesses rarely match those statements perfectly. Disclosure schedules close the gap. Chambers and Partners describes them as documents attached to the purchase agreement to supplement, qualify and disclose exceptions to the representations and warranties.',
          'The practical effect is about risk. Thompson Coburn explains that if pending litigation is disclosed on a schedule, the buyer generally takes that risk unless it negotiates a special indemnity. If it is not disclosed and turns out to be true, the seller may face an indemnification claim. Pillsbury describes the reps, as modified by the schedules, as the basis for indemnification.',
          'This guide is general information. Purchase agreements vary, and none of this is legal advice.',
        ],
      },
      {
        heading: 'The two kinds',
        blocks: [
          'Most schedules do one of two jobs, and the difference matters when something goes wrong.',
          {
            type: 'table',
            head: ['', 'Exception schedule', 'List schedule'],
            rows: [
              ['What it does', 'Shows where a rep is not fully true', 'Supplies information a rep asks for'],
              ['Example rep', 'No litigation in the last five years', 'All material contracts are listed on Schedule 3.12'],
              ['Example entry', 'A wrongful termination claim filed by a former employee', 'The top customer contracts, leases and supplier agreements'],
              ['Effect', 'Narrows the seller’s promise', 'Becomes a promise that the list is complete'],
            ],
          },
          'The examples follow Pillsbury and Thompson Coburn. Common list schedules cover owned and leased real estate, registered intellectual property, insurance policies, employee benefit plans, permits, debt and the largest customers and suppliers.',
        ],
      },
      {
        heading: 'How they get written',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'The draft agreement sets the questions',
                text: 'Each rep that says “except as set forth on Schedule X” or “Schedule X lists” creates a schedule to fill. The seller’s counsel maps them out once the buyer’s draft arrives.',
              },
              {
                title: 'The people who know the business answer',
                text: 'Thompson Coburn advises that those with knowledge of the business prepare the schedules, with tax, environmental, IP and benefits specialists on their sections. Pillsbury calls them one of the most time-consuming deliverables on the sell side.',
              },
              {
                title: 'Counsel shapes the wording',
                text: 'Lawyers make sure each disclosure matches the rep it qualifies. UpCounsel suggests matching each disclosure to the corresponding section and starting early, alongside the main agreement.',
              },
              {
                title: 'The buyer reviews them against diligence',
                text: 'The buyer’s team compares the schedules with what it saw in the data room. Epstein Becker Green warns that inconsistencies between the two can lead to indemnity claims or a failure to close.',
              },
              {
                title: 'They are final at signing',
                text: 'The schedules are attached when the agreement is signed. Whether they can change before closing is a negotiated point, covered below.',
              },
            ],
          },
        ],
      },
      {
        heading: 'Updates between signing and closing',
        blocks: [
          'Many deals sign on one day and close weeks later. In between, new facts can appear: a customer gives notice, a claim is filed. The seller may want to update the schedules so it is not in breach at closing.',
          'UpCounsel notes that updates are generally allowed only if the purchase agreement permits them, and often require the buyer’s consent. It adds that buyers are usually more open to updates that add required information than to new exceptions.',
          'The key question is what an update does. If a new exception cures the breach for indemnification purposes, the risk moves to the buyer. Buyers often respond by keeping the right to walk away if the update is material, or by keeping their indemnity claim even after an update.',
        ],
      },
      {
        heading: 'Where schedules go wrong',
        blocks: [
          {
            type: 'list',
            items: [
              '**Vague entries.** Epstein Becker Green tells buyers to be wary of broadly drafted or ambiguous disclosures. UpCounsel suggests naming parties, dates and amounts.',
              '**Data room, not schedule.** Chambers notes that disclosures made during diligence do not substitute for the schedules. An issue raised in the data room still needs to appear on the schedule.',
              '**Incomplete or outdated lists.** Chambers lists incomplete information, missing the scope of a rep and not involving the right employees among the common mistakes.',
              '**Too much, or too little.** Pillsbury notes that over-disclosure lowers the seller’s risk but can alarm a buyer, while under-disclosure creates indemnification exposure.',
            ],
          },
          {
            type: 'callout',
            title: 'Questions to ask your counsel',
            text: 'Which reps call for a schedule? Does a disclosure in one schedule count against other reps? Can the schedules be updated before closing, and what does an update do to indemnification? Who on our team owns each schedule?',
          },
        ],
      },
      {
        heading: 'Why it matters early',
        blocks: [
          'For a seller, the schedules are the last chance to tell the buyer what the business really looks like, on paper that will be read again if something goes wrong. For a buyer, they are the list of risks it agreed to take. Both sides do better when the schedules are started early and checked against diligence, not assembled the night before signing.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'Schedule questions tend to arrive as messages: the CFO on Slack, the landlord on WhatsApp, the buyer’s counsel on LinkedIn. In Merger, the messaging accounts you connect sit in one inbox, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to review and approve onto the Deal Desk, with the conversation attached.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'Pillsbury via JD Supra, Disclosure schedules: what are they and why do they matter (May 22, 2024)',
        href: 'https://www.jdsupra.com/legalnews/disclosure-schedules-what-are-they-and-6449034/',
        accessed: '2026-12-13',
      },
      {
        label: 'Thompson Coburn, Buying and selling a business: disclosure schedules and why they matter (November 22, 2019)',
        href: 'https://thompsoncoburn.com/insights/publications/item/2019-11-22/buying-and-selling-a-business-disclosure-schedules-and-why-they-matter',
        accessed: '2026-12-13',
      },
      {
        label: 'Chambers and Partners, What you need to know about disclosure schedules (February 6, 2023)',
        href: 'https://chambers.com/articles/what-you-need-to-know-about-disclosure-schedules',
        accessed: '2026-12-13',
      },
      {
        label: 'Epstein Becker Green, Proven strategies to avoid potential landmines in disclosure schedules (2012)',
        href: 'https://www.ebglaw.com/health-law-advisor/proven-strategies-to-avoid-potential-landmines-in-disclosure-schedules',
        accessed: '2026-12-13',
      },
      {
        label: 'UpCounsel, Disclosure schedules',
        href: 'https://upcounsel.com/disclosure-schedules',
        accessed: '2026-12-13',
      },
    ],
  },
  // ── 2026-12-15 ───────────────────────────────────────────────────────────
  {
    slug: 'commercial-lease-terms-explained-what-a-tenant-and-a-building-buyer-read',
    type: T.list,
    audience: 'Commercial tenants, real estate investors and brokers',
    title: 'Commercial lease terms explained: what a tenant and a building buyer read',
    description:
      'Rentable square feet, gross and net, CAM, base year, escalations, improvement allowance, percentage rent, renewal, assignment and holdover, in plain language with illustrative math.',
    dek: 'The rent on the first page is the start of the number, not the end of it. Ten terms decide what a space really costs, and what a building is really worth.',
    published: '2026-12-15',
    readMinutes: 7,
    illustrative: false,
    sections: [
      {
        heading: 'Two people read the same lease',
        blocks: [
          'A tenant reads a commercial lease to learn what the space will cost and how hard it is to leave. A buyer of the building reads the same lease to learn how much income it produces and how long that income lasts. They are looking at the same clauses from opposite sides.',
          'This list covers the terms that move money. Meanings shift by market, property type and country, so the definition in the lease itself always wins. This is general information, not legal advice, and the figures are illustrative.',
        ],
      },
      {
        heading: '1. Rentable and usable square feet',
        blocks: [
          'REMAX describes usable square footage as the actual space inside the suite. Rentable square footage adds a share of common areas such as lobbies and hallways. The difference between the two is called the load factor.',
          'Rent is usually charged on the rentable number. Say a suite has 5,000 usable square feet and a 15% load. The tenant pays on 5,750. At 30 dollars a foot per year that is 172,500 dollars, not 150,000. Two suites with the same quoted rate can cost different amounts for the same working space.',
        ],
      },
      {
        heading: '2. Gross, modified gross and net',
        blocks: [
          'These words say who pays the building’s running costs.',
          {
            type: 'table',
            head: ['Lease type', 'What the tenant pays', 'Who carries cost increases'],
            rows: [
              ['Full-service gross', 'One amount that covers rent and the incidental costs', 'Mostly the landlord, unless there is a base year'],
              ['Modified gross', 'Rent plus a negotiated share of certain costs', 'Split, as the lease says'],
              ['Single or double net', 'Rent plus one or two costs, such as property tax and insurance', 'The tenant, for those items'],
              ['Triple net (NNN)', 'Rent plus taxes, insurance and maintenance', 'Mostly the tenant'],
            ],
          },
          'BDC, the Canadian business development bank, describes triple net as a lease where the landlord carries no costs other than structural repairs. The labels are shorthand. Two leases both called modified gross can split costs in very different ways, so read the list of expenses and not just the title.',
        ],
      },
      {
        heading: '3. CAM',
        blocks: [
          'Common area maintenance is the cost of looking after the shared parts of a property: landscaping, snow removal, cleaning, parking areas. Area Development explains that the charge is usually based on the square footage a tenant leases as a percentage of the whole facility.',
          'The useful questions are what counts as CAM, whether yearly increases are capped, and whether the tenant can see the records behind the bill. LoopNet notes that some landlords also pass through the spread-out cost of replacing big items such as roofs and HVAC systems.',
        ],
      },
      {
        heading: '4. Base year',
        blocks: [
          'In many gross leases the landlord covers operating costs at the level of the first year, and the tenant pays its share of any increase after that. That first year is the base year.',
          'If a tenant’s share of costs is 40,000 dollars in the base year and 46,000 in year three, the tenant owes 6,000 on top of rent that year. A base year with unusually low costs makes every later year look more expensive, so tenants often ask how it was calculated.',
        ],
      },
      {
        heading: '5. Escalations',
        blocks: [
          'An escalation clause raises the rent over time. REMAX lists the common forms: a fixed percentage each year, increases at scheduled points, or a change tied to a measure such as the consumer price index.',
          'A 3% annual increase takes 100,000 dollars of rent to about 115,900 in year six. For the tenant that is a budget line. For a building buyer it is growth already written into the income.',
        ],
      },
      {
        heading: '6. Tenant improvement allowance',
        blocks: [
          'A tenant improvement allowance is money the landlord puts toward building out the space, usually quoted in dollars per square foot. REMAX notes it covers permanent improvements, not furniture. The tenant typically pays anything above the allowance.',
          'Ask what condition the space is delivered in, what the allowance can be spent on, and when it is paid. BDC adds a detail many tenants miss: improvements attached to the building usually become the landlord’s property unless the lease says otherwise.',
        ],
      },
      {
        heading: '7. Percentage rent',
        blocks: [
          'Common in malls and multi-tenant retail. BDC describes it as base rent plus a percentage of gross sales over a certain minimum. That minimum is often called the breakpoint.',
          'Illustrative: a shop has a breakpoint of 1.5 million dollars in sales and pays 6% above it. If it sells 2 million, it owes 6% of 500,000, or 30,000 dollars, on top of base rent. The definition of gross sales matters as much as the percentage. Check how returns and online orders are treated.',
        ],
      },
      {
        heading: '8. Renewal options',
        blocks: [
          'A renewal option gives the tenant the right to stay after the first term ends. Area Development notes the rate is usually set one of three ways: on the existing lease terms, by a set adjustment, or at market.',
          'Options often have a notice window. Miss it and the right can be lost. A buyer reads options differently: a renewal at a rate well below market helps the tenant and limits the income of whoever owns the building next.',
        ],
      },
      {
        heading: '9. Assignment and sublease',
        blocks: [
          'An assignment transfers the lease to someone else. In a sublease the original tenant stays on the lease and rents the space to another party. REMAX notes the landlord usually has to approve either one.',
          'This clause matters on the day a business is sold. If the location is valuable, the buyer of the business needs the lease to come with it. Sellers are better off reading the consent language before they go to market than after a letter of intent is signed.',
        ],
      },
      {
        heading: '10. Holdover',
        blocks: [
          'Holdover is what happens when a tenant stays past the end of the lease. The rent usually jumps. Area Development, writing about industrial leases in 2007, described 200% of the last month’s rent as a typical landlord requirement. The figure is negotiated and varies, but the direction does not: staying late is expensive.',
        ],
      },
      {
        heading: 'How a building buyer uses the same list',
        blocks: [
          {
            type: 'list',
            items: [
              '**Income:** base rent, escalations and percentage rent show what the building earns and how it grows.',
              '**Costs:** gross or net, CAM caps and base years show which increases the owner can pass on.',
              '**Length:** end dates and renewal options show how long the income lasts, and at what rate.',
              '**Cash still owed:** unpaid improvement allowances are a bill that may follow the building to its new owner.',
            ],
          },
          {
            type: 'callout',
            title: 'Questions to ask before signing',
            text: 'What is the total yearly cost, including every pass-through? Which number of square feet is the rent based on? What could make the cost rise, and is there a cap? When is the last day to renew? Who has to agree if the business is sold?',
          },
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'Lease terms are often discussed in messages before they reach a draft: a rate on WhatsApp, an allowance on LinkedIn, a renewal question on Slack. In Merger, the messaging accounts you connect sit in one inbox, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to review and approve onto the Deal Desk, with the conversation attached.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'REMAX, Commercial lease terms (April 16, 2026)',
        href: 'https://blog.remax.com/commercial-lease-terms/',
        accessed: '2026-12-15',
      },
      {
        label: 'BDC, 13 terms you need to understand before signing your commercial real estate lease',
        href: 'https://www.bdc.ca/en/articles-tools/money-finance/buy-lease-commercial-real-estate/13-terms-you-need-to-understand-before-signing-your-commercial-real-estate-lease',
        accessed: '2026-12-15',
      },
      {
        label: 'LoopNet, Lease terms commercial investors need to know',
        href: 'https://www.loopnet.com/learn/lease-terms-you-need-to-know/1213924847',
        accessed: '2026-12-15',
      },
      {
        label: 'Area Development, A commercial tenant’s guide to lease terms (December 2007 / January 2008)',
        href: 'https://www.areadevelopment.com/AssetManagement/dec07/commercialTenants.shtml',
        accessed: '2026-12-15',
      },
    ],
  },
  {
    slug: 'venture-debt-vs-revenue-based-financing-how-each-is-repaid',
    type: T.comparison,
    audience: 'Founders, operators and private credit',
    title: 'Venture debt vs revenue-based financing: how each is repaid',
    description:
      'One is a term loan sized on your last round. The other takes a share of monthly revenue until a cap is reached. Cost, covenants, warrants and fit, with sources and illustrative math.',
    dek: 'Both put cash in a growing company without a new equity round. They are sized differently, repaid differently, and hurt in different ways when growth slows.',
    published: '2026-12-15',
    readMinutes: 7,
    illustrative: false,
    sections: [
      {
        heading: 'The short version',
        blocks: [
          'Venture debt is a loan to a company that has already raised venture capital. It has an interest rate, a schedule and a maturity date. The lender is mostly betting on the investors behind the company and on its next round.',
          'Revenue-based financing is an advance repaid as a share of monthly revenue until the company has paid back a fixed multiple of what it received. The funder is betting on the revenue itself.',
          'This guide compares them for a founder choosing between the two. Most published ranges come from lenders and finance platforms that sell these products, so treat them as typical and not as a quote. Nothing here is financial advice.',
        ],
      },
      {
        heading: 'Side by side',
        blocks: [
          {
            type: 'table',
            head: ['', 'Venture debt', 'Revenue-based financing'],
            rows: [
              ['Sized on', 'The last equity round, often 20% to 35% of it (Carta, Shopify); Ramp says 25% to 50%', 'Monthly revenue; amounts are usually smaller'],
              ['Repaid by', 'Interest first, then fixed monthly principal', 'A share of monthly revenue, typically 1% to 15%, sometimes up to 25% (NerdWallet)'],
              ['Total cost', 'Interest, fees and often warrants', 'A cap, typically 1.2 to 3 times the advance (NerdWallet, Shopify)'],
              ['Length', 'Often two to four years', 'Often no fixed end date; it ends when the cap is paid'],
              ['Equity', 'Warrants are common', 'Usually none; some funders ask for a small warrant or success fee (Flow Capital)'],
              ['Best fit', 'Venture-backed, recently funded', 'Steady or recurring revenue, with or without venture investors'],
            ],
          },
        ],
      },
      {
        heading: 'How venture debt works',
        blocks: [
          'Carta notes that venture debt is usually offered when a company is also closing an equity round. A company that raises 10 million dollars might borrow another 2 to 3.5 million alongside it. The goal is more runway before the next round, with less dilution than selling more shares.',
          'Shopify describes terms of three to four years, with interest-only payments for the first six to twelve months. Ramp gives a range of 24 to 48 months, with six to eighteen months of interest only. Published interest rates differ by source and year: Shopify cites 7% to 12%, and Ramp cites 10% to 13.5%.',
          'Then come the parts that are easy to skip:',
          {
            type: 'list',
            items: [
              '**Warrants.** The lender gets the right to buy shares at a set price. Ramp cites coverage of 5% to 30% of the loan amount, which it puts at about 1% to 2% of the equity once exercised.',
              '**Covenants.** Ramp lists revenue targets, limits on burn and minimum cash balances. Carta says they tend to be lighter than in other loans, but a miss can still mean default.',
              '**Fees.** Expect an upfront fee and often a final payment fee.',
              '**Place in line.** If the company fails or is sold, lenders are paid before shareholders.',
            ],
          },
        ],
      },
      {
        heading: 'How revenue-based financing works',
        blocks: [
          'The contract has three numbers: the advance, the share of revenue, and the cap. The company pays the share every month. In a strong month it pays more. In a weak month it pays less. When total payments reach the cap, it is done.',
          'That flexibility is the main appeal. There is usually no equity to give up, and Shopify and Flow Capital both describe it as having no personal guarantee. Confirm that in the contract, because terms vary by funder.',
          'The main drawback is cost. The cap is fixed, so paying it off quickly does not make it cheaper. It makes the same cost land in less time, which raises the effective annual rate. NerdWallet adds that monthly payments can strain cash flow and lists companies with tight margins as a poor fit, since the payment comes off revenue, not profit.',
        ],
      },
      {
        heading: 'The same million, two ways',
        blocks: [
          'Illustrative numbers, rounded, before fees.',
          '**Venture debt.** A company borrows 1 million dollars at 12%. It pays interest only for twelve months, 10,000 a month. Then it repays principal and interest over the next 24 months, about 47,000 a month. Over three years it pays about 1.25 million. If the lender also has 10% warrant coverage, it can buy 100,000 dollars of stock at the set price.',
          '**Revenue-based financing.** A company takes a 1 million dollar advance with a 1.4 cap and pays 7% of monthly revenue. It owes 1.4 million in total.',
          {
            type: 'list',
            items: [
              'At 500,000 dollars of monthly revenue it pays 35,000 a month and finishes in 40 months.',
              'At 800,000 dollars a month it pays 56,000 and finishes in 25 months.',
              'If revenue falls to 300,000, the payment drops to 21,000 and the end date moves out.',
            ],
          },
          'The loan is cheaper in cash if everything goes to plan. The advance costs more but bends with the business. The warrants are the part of the loan that is hard to price today, because their cost depends on what the company is worth later.',
        ],
      },
      {
        heading: 'What happens when growth slows',
        blocks: [
          'This is the question that separates them. With venture debt the monthly payment does not change when revenue drops, and a covenant may be tested at the worst moment. The company may have to ask the lender for a waiver while it is also trying to raise money.',
          'With revenue-based financing the payment shrinks on its own. The obligation does not go away, though, and a share of every sale keeps leaving the business before payroll and suppliers are paid.',
        ],
      },
      {
        heading: 'Which one fits',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'Did you raise equity in the past year?',
                text: 'Ramp says venture lenders typically want an institutional round within the past twelve months. Without one, venture debt is harder to get.',
              },
              {
                title: 'Is revenue steady enough to share?',
                text: 'Revenue-based funders look for recurring or predictable sales. A company with no revenue yet is not a fit.',
              },
              {
                title: 'What are your margins?',
                text: 'Giving up 7% of revenue is manageable with high gross margins and painful with thin ones.',
              },
              {
                title: 'What is the money for?',
                text: 'Marketing or inventory that pays back in months suits an advance. Extending runway to the next milestone is the usual case for venture debt.',
              },
            ],
          },
          {
            type: 'callout',
            title: 'Questions to ask either funder',
            text: 'What is the total I will repay, in dollars, under three revenue scenarios? What counts as a default? Is there any warrant, success fee or personal guarantee? What happens if I repay early, sell the company or raise another round?',
          },
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'Founders often talk to several lenders at once, and the terms arrive across LinkedIn, WhatsApp and Slack. In Merger, the messaging accounts you connect sit in one inbox, introductions can be saved to the Rolodex linked to the message they came from, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to review.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'Carta, Venture debt (March 6, 2025)',
        href: 'https://carta.com/learn/startups/fundraising/debt-financing/venture-debt/',
        accessed: '2026-12-15',
      },
      {
        label: 'Shopify, Venture debt (June 20, 2025)',
        href: 'https://www.shopify.com/blog/venture-debt',
        accessed: '2026-12-15',
      },
      {
        label: 'Ramp, What is venture debt (updated October 8, 2026)',
        href: 'https://www.ramp.com/blog/what-is-venture-debt',
        accessed: '2026-12-15',
      },
      {
        label: 'NerdWallet, Revenue-based financing: what it is, pros, cons (updated March 5, 2026)',
        href: 'https://www.nerdwallet.com/business/loans/learn/revenue-based-financing',
        accessed: '2026-12-15',
      },
      {
        label: 'Shopify, What is revenue-based financing? (June 23, 2025)',
        href: 'https://www.shopify.com/blog/revenue-based-financing',
        accessed: '2026-12-15',
      },
      {
        label: 'Flow Capital, Pros and cons of RBF vs. venture debt',
        href: 'https://www.flowcap.com/resources/pros-cons-of-rbf',
        accessed: '2026-12-15',
      },
    ],
  },
  // ── 2026-12-16 ───────────────────────────────────────────────────────────
  {
    slug: 'non-performing-note-purchase-walkthrough-buying-a-defaulted-commercial-mortgage',
    type: T.useCase,
    audience: 'Commercial real estate investors, lenders and brokers',
    title: 'Non-performing note purchase walkthrough: buying a defaulted commercial mortgage',
    description:
      'An illustrative walkthrough of buying a defaulted commercial mortgage from a bank: price, diligence, the loan sale agreement, and the four ways it can end.',
    dek: 'The building is not for sale, but the loan on it is. A walkthrough of what the buyer of a defaulted mortgage really gets, and why owning the loan is not the same as owning the property.',
    published: '2026-12-16',
    readMinutes: 7,
    illustrative: true,
    sections: [
      {
        heading: 'The deal',
        blocks: [
          'Priya invests in small retail centers. A loan broker tells her that a regional bank wants to sell a mortgage on a neighborhood center she has driven past for years. The borrower stopped paying seven months ago. The unpaid balance is 8 million dollars. Her own estimate is that the center would sell for about 7 million today.',
          'The bank is not selling the center, because the bank does not own it. It is selling the loan. Whoever buys it steps into the bank’s place as lender, with the same rights and the same problems.',
          'This walkthrough follows that purchase in the United States. Foreclosure law differs a lot from state to state, so treat it as a map and not as legal advice. The figures are illustrative.',
        ],
      },
      {
        heading: 'Why the bank sells',
        blocks: [
          'A bank can foreclose and take the property. Many would prefer not to. An article in Multi-Housing News gives the reasons: by selling the note the bank stays out of the chain of title, avoids liability for the property’s environmental condition, and skips the cost of managing and marketing a building.',
          'Hunton’s checklist for Practical Law adds that loan sales become more common when real estate markets decline, because lenders want problem loans off their books. Non-performing loans can sell at a substantial discount to the balance.',
        ],
      },
      {
        heading: 'Step 1: work out a price',
        blocks: [
          'Priya starts from the building and not from the balance. An 8 million dollar loan secured by a 7 million dollar property is not worth 8 million. Womble Bond Dickinson’s 2024 checklist suggests the lower of two numbers: the estimated value of the property, and the most a buyer can pay and still reach its minimum return. Then discount for risk.',
          {
            type: 'list',
            items: [
              'Estimated property value: 7 million dollars.',
              'Legal costs, unpaid taxes and repairs she expects to cover: 500,000.',
              'Room for delay, risk and profit: 900,000.',
              'Her price: 5.6 million, or 70% of the unpaid balance.',
            ],
          },
        ],
      },
      {
        heading: 'Step 2: sign an NDA and read the file',
        blocks: [
          'The bank opens the loan file after Priya signs a confidentiality agreement. Diligence is short. Both Mayer Brown and Hunton describe a period of around 30 days. She needs answers to two sets of questions, one about the loan and one about the building.',
          {
            type: 'list',
            items: [
              '**The original note.** Hunton advises taking possession of the original promissory note and not a copy, because many jurisdictions have refused foreclosure when the lender could not produce it.',
              '**The chain of transfers.** An allonge is a page attached to the note that endorses it from one holder to the next. Every past transfer should be there.',
              '**The mortgage and its place in line.** Pillsbury’s checklist says to order a new title report, since new liens may have been recorded, and to check whether property taxes are current.',
              '**The guaranty.** Is there one, who signed it, and is it capped?',
              '**The borrower’s side.** Shutts & Bowen’s list asks whether the borrower has known defenses, such as a lender that promised a modification or did not fully fund the loan.',
              '**The property.** Rent roll, tenants who are actually paying, condition and environmental reports. Contacting the property manager may be off-limits without the seller’s permission.',
            ],
          },
          'Priya finds one surprise. Property taxes are a year behind, at 140,000 dollars. Unpaid property taxes usually rank ahead of a mortgage, so she counts them as her cost and not the borrower’s.',
        ],
      },
      {
        heading: 'Step 3: sign the loan sale agreement',
        blocks: [
          'The agreement looks a lot like a property purchase contract, with one big difference. Hunton describes these sales as being as is. The bank typically confirms that it owns the loan and holds the note, and makes no promise about the condition of the property, the completeness of the file or whether the lien can be enforced.',
          'Mayer Brown notes that a deal can be signed and closed on the same day. If it is not, the buyer will likely put up a deposit, which the seller keeps if the buyer fails to close. At closing Priya wires 5.6 million dollars and receives the original note, an allonge to her company, an assignment of the mortgage ready to record, and assignments of the rents and the guaranty.',
          'She is now the lender. The borrower still owns the center.',
        ],
      },
      {
        heading: 'Step 4: four ways it can end',
        blocks: [
          'Priya calls the borrower the same week. What happens next depends on him as much as on her.',
          {
            type: 'table',
            head: ['Outcome', 'What happens', 'Illustrative result for Priya, before costs'],
            rows: [
              ['New terms', 'She modifies the loan and the borrower starts paying again', 'Income on 5.6 million invested, with the full balance still owed'],
              ['Discounted payoff', 'The borrower refinances and pays less than the full balance to settle', 'A payoff of 6.4 million is 800,000 more than she paid'],
              ['Deed in lieu', 'The borrower hands over the property instead of going through foreclosure', 'She owns the center, with any liens that survive'],
              ['Foreclosure', 'The property is sold at auction', 'She takes title, or someone outbids her and she is paid'],
            ],
          },
          'The auction deserves a closer look. A foreclosing lender can usually bid the debt it is owed instead of cash, which is called a credit bid. GlobeSt quotes a lawyer who makes the limit plain: you can credit bid up to the amount of the note, but anyone with more cash can outbid you. Foreclosing does not guarantee that you end up with the property.',
          'In this story the borrower finds a new lender and offers 6.4 million dollars. Priya wanted the building. She takes the payoff, because it is certain and it is now.',
        ],
      },
      {
        heading: 'What could have gone wrong',
        blocks: [
          {
            type: 'list',
            items: [
              '**Bankruptcy.** A borrower that files can stop a foreclosure for a time, and a court-approved plan can change the loan’s terms or sell the property. One finance executive told GlobeSt in 2010 that it could delay title by as long as two years.',
              '**A slow state.** Some states allow foreclosure without a lawsuit and some require a court case. The same loan can take far longer to resolve in one than in the other.',
              '**Inherited claims.** If the old lender broke a promise to the borrower, the borrower may raise it against the new one.',
              '**A broken paper trail.** A missing note or a gap in the transfers can stall everything, and an as-is sale leaves the buyer holding the problem.',
            ],
          },
          {
            type: 'callout',
            title: 'Questions to ask before you bid',
            text: 'Does the seller have the original note and every transfer? What ranks ahead of this mortgage? Has the borrower made claims against the lender? How long does foreclosure take in this state? Would I be happy with each of the four outcomes at this price?',
          },
        ],
      },
      {
        heading: 'The point',
        blocks: [
          'A buyer who only wants the building should think twice about buying the loan. The purchase makes sense when the price works even if the borrower pays, settles, files for bankruptcy or loses the property to a higher bidder.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'Note sales often start as a message: a loan broker on LinkedIn, a banker on WhatsApp, a title contact on Slack. In Merger, the messaging accounts you connect sit in one inbox, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to review and approve onto the Deal Desk, with the conversation attached.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'Mayer Brown, US commercial real estate loan purchase and sale considerations (July 16, 2020)',
        href: 'https://www.mayerbrown.com/-/media/files/perspectives-events/publications/2020/07/us-commercial-real-estate-loan-purchase-and-sale-considerations.pdf%3Frev=-1',
        accessed: '2026-12-16',
      },
      {
        label: 'Hunton for Practical Law, Loan purchase due diligence transaction checklist (2020; written for performing loans)',
        href: 'https://hunton.com/media/publication/73121_loan-purchase-due-diligence-transaction-checklist.pdf',
        accessed: '2026-12-16',
      },
      {
        label: 'Pillsbury via JD Supra, Acquiring distressed commercial mortgage loans: a diligence checklist (November 8, 2022)',
        href: 'https://www.jdsupra.com/legalnews/acquiring-distressed-commercial-7900935/',
        accessed: '2026-12-16',
      },
      {
        label: 'Womble Bond Dickinson, Debt purchase transactions: beware of the risks (March 29, 2024)',
        href: 'https://www.womblebonddickinson.com/us/insights/alerts/debt-purchase-transactions-beware-risks',
        accessed: '2026-12-16',
      },
      {
        label: 'Shutts & Bowen, Buying distressed debt to get the underlying property (October 19, 2020; Florida)',
        href: 'https://www.shutts.com/business-and-legal-insights/buying-distressed-debt-to-get-the-underlying-property',
        accessed: '2026-12-16',
      },
      {
        label: 'Multi-Housing News, 6 things to consider before purchasing non-performing notes (2011)',
        href: 'https://www.multihousingnews.com/?p=1004045315',
        accessed: '2026-12-16',
      },
      {
        label: 'GlobeSt, Loan to own: expect the unexpected (September 1, 2010)',
        href: 'https://globest.com/2010/09/01/loan-to-own-expect-the-unexpected?amp=1',
        accessed: '2026-12-16',
      },
    ],
  },
  {
    slug: 'how-a-nav-loan-works-when-a-private-equity-fund-borrows-against-its-portfolio',
    type: T.guide,
    audience: 'Private equity, fund investors and private credit',
    title: 'How a NAV loan works: when a private equity fund borrows against its portfolio',
    description:
      'A step-by-step guide to net asset value loans: how they are sized, where the money goes, how exits repay them, and what fund investors should ask. With illustrative math.',
    dek: 'A fund has spent its investors’ money and is not ready to sell. It can still borrow, using the companies it owns as support. Here is how that works, and who is paid first when a company is sold.',
    published: '2026-12-16',
    readMinutes: 7,
    illustrative: false,
    sections: [
      {
        heading: 'The idea in one paragraph',
        blocks: [
          'Net asset value, or NAV, is what a fund’s investments are worth after its debts. A NAV loan is a loan to the fund, or to a company sitting just below it, backed by the value of those investments. The Institutional Limited Partners Association (ILPA), which represents fund investors, describes these facilities as credit backed by the value of the fund’s investments.',
          'This guide covers the buyout-style private equity fund, the usual borrower in ILPA’s 2024 guidance. Terms vary by fund and lender. The math is illustrative, and none of this is investment advice.',
        ],
      },
      {
        heading: 'NAV loan or subscription line',
        blocks: [
          'Funds also borrow early in life, through a subscription line. The two are easy to confuse because both are loans to the fund. What stands behind them is different.',
          {
            type: 'table',
            head: ['', 'Subscription line', 'NAV loan'],
            rows: [
              ['Backed by', 'Money investors have promised and not yet paid in', 'The companies the fund already owns'],
              ['When', 'Early, while there are commitments left to call', 'Usually later, after most commitments are drawn'],
              ['Typical shape', 'A short-term revolving line', 'Usually a term loan, often three to five years (PitchBook, 2023)'],
              ['Cost', 'Usually lower', 'Usually higher (ILPA)'],
              ['Repaid from', 'Capital calls', 'Sales of companies and other cash from the portfolio'],
            ],
          },
        ],
      },
      {
        heading: 'Step 1: size the loan',
        blocks: [
          'The lender looks at the portfolio and lends a modest share of its value. PitchBook’s 2023 note puts a typical loan-to-value ratio between 10% and 25%.',
          'Take a fund with six companies and a NAV of 500 million dollars. At 12%, the loan is 60 million. That leaves a wide cushion, and the cushion is there because private company values are estimates and the companies cannot be sold in a week.',
          'A portfolio of many similar-sized companies supports more borrowing than one where a single company is half the value.',
        ],
      },
      {
        heading: 'Step 2: set up the borrower and the security',
        blocks: [
          'ILPA says NAV facilities often involve two special purpose vehicles. One borrows. It owns a second, which holds the fund’s interests in the companies. If the loan defaults, the lender may be able to take the shares of the holding vehicle.',
          'Proskauer notes that the security almost always includes the bank accounts where distributions from the companies arrive. In practice that is what matters most: when a company is sold, the cash lands in an account the lender has a claim on.',
        ],
      },
      {
        heading: 'Step 3: put the money to work',
        blocks: [
          'The proceeds usually go one of two ways.',
          {
            type: 'list',
            items: [
              '**Into the portfolio.** Add-on acquisitions, follow-on investment, or refinancing more expensive debt at one of the companies. ILPA cites a Fund Finance Association estimate that 80% of NAV facilities have supported portfolio companies.',
              '**Out to investors.** The fund pays a distribution before it has sold anything. The same estimate puts this at 20%.',
            ],
          },
          'The second use gets most of the debate, because investors receive borrowed money and not sale proceeds. ILPA adds that such a distribution can be recallable, and often is. The fund may be able to ask for it back.',
        ],
      },
      {
        heading: 'Step 4: watch the ratio',
        blocks: [
          'The loan agreement sets limits, and loan-to-value is the main one. Keep the 60 million dollar loan and suppose the limit is 20%.',
          {
            type: 'list',
            items: [
              'NAV of 500 million: the ratio is 12%.',
              'NAV falls to 400 million: the ratio is 15%. Nothing happens yet.',
              'NAV falls to 280 million: the ratio is about 21%. The limit is broken.',
            ],
          },
          'At that point, ILPA explains, the fund may have to repay part or all of the loan, or cash from the companies may be swept to the lender until the ratio is back in line. Values tend to fall when selling is hardest, so this pressure can arrive at a bad time.',
        ],
      },
      {
        heading: 'Step 5: repay it from exits',
        blocks: [
          'Suppose interest is 10% a year and is added to the loan instead of paid in cash. After two years the fund owes about 72.6 million dollars. Then it sells a company for 150 million.',
          'The lender is paid first. 72.6 million goes to the loan, and 77.4 million is left for the fund and its investors. Without the loan, the whole 150 million would have been available, but the fund would not have had 60 million to use two years earlier.',
          'So the question for the loan is simple to ask and hard to answer. Did the 60 million earn more than the 12.6 million it cost?',
        ],
      },
      {
        heading: 'What it does to the fund’s numbers',
        blocks: [
          'DPI is the cash a fund has paid out divided by the cash investors paid in. Say investors have paid in 400 million dollars and received 100 million. DPI is 0.25.',
          'The fund borrows 60 million and distributes it. DPI rises to 0.40, and no company has been sold. Subtract the loan that still has to be repaid and it is 0.25 again. PitchBook suggests investors run that second calculation. ILPA says early distributions funded this way have a material effect on both IRR and DPI, and its model disclosure asks for net IRR with and without the facility.',
        ],
      },
      {
        heading: 'The risk that is easy to miss',
        blocks: [
          'In a normal buyout each company carries its own debt. If one fails, the others are not on the hook. A NAV loan can be backed by all of them together. ILPA warns that strong companies could be affected by a default, and that the concern is greater when the money is used to support a struggling one.',
          'Defaults have been rare, according to PitchBook’s 2023 note. The structure still links companies that were separate before.',
        ],
      },
      {
        heading: 'Does the fund need permission?',
        blocks: [
          'It depends on the limited partnership agreement. ILPA points out that older agreements were often written without NAV loans in mind, and that some managers have relied on a general borrowing clause. Its position is that unless the agreement clearly allows the loan, the manager should get consent from the fund’s advisory committee first, whatever the money is for.',
          {
            type: 'callout',
            title: 'Questions a fund investor can ask',
            text: 'Why this loan and not a sale? How large is it compared with NAV, and what is the limit? Where does the money go? If it funds a distribution, can that be recalled, and does it trigger carry? Which companies support the loan? What do the returns look like without it?',
          },
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'Fund financing conversations run across many chats: a lender on LinkedIn, an investor on WhatsApp, the finance team on Slack. In Merger, the messaging accounts you connect sit in one inbox, introductions can be saved to the Rolodex linked to the message they came from, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to review.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'ILPA, Guidance on NAV-based facilities (July 25, 2024)',
        href: 'https://ilpa.org/wp-content/uploads/2024/07/ILPA-Guidance-on-NAV-Facilities-2024.pdf',
        accessed: '2026-12-16',
      },
      {
        label: 'PitchBook, NAVigating considerations and controversies around NAV loans (December 12, 2023)',
        href: 'https://files.pitchbook.com/website/files/pdf/Q4_2023_PitchBook_Analyst_Note_NAVigating_Considerations_and_Controversies_Around_NAV_Loans.pdf',
        accessed: '2026-12-16',
      },
      {
        label: 'Proskauer, ILPA guidance on NAV facilities',
        href: 'https://proskauer.com/alert/ilpa-guidance-on-nav-facilities',
        accessed: '2026-12-16',
      },
      {
        label: 'DLA Piper, ILPA releases new NAV facilities guidance (August 5, 2024)',
        href: 'https://www.dlapiper.com/en-pt/insights/publications/2024/08/ilpa-releases-new-nav-facilities-guidance',
        accessed: '2026-12-16',
      },
    ],
  },
  // ── 2026-12-17 ───────────────────────────────────────────────────────────
  {
    slug: 'venture-capital-term-sheet-terms-explained-what-founders-and-investors-sign',
    type: T.list,
    audience: 'Founders, angels and venture investors',
    title: 'Venture capital term sheet terms explained: what founders and investors sign',
    description:
      'A plain-language list of the terms in a venture capital term sheet: valuation, option pool, liquidation preference, board seats, protective provisions and more.',
    dek: 'A term sheet is a few pages long and mostly not binding. It still sets who owns what, who gets paid first and who can say no. Here is each term, with the number or question that matters.',
    published: '2026-12-17',
    readMinutes: 7,
    illustrative: false,
    sections: [
      {
        heading: 'What a term sheet is',
        blocks: [
          'A term sheet is the outline of an investment. The lead investor and the company agree on the main points, then lawyers turn them into the long documents everyone signs. Carta describes it as mostly nonbinding, and the round is not done until the definitive agreements are signed and the money is wired.',
          'This list covers a priced round in a US startup, where investors buy preferred stock. Terms differ by country, stage and deal. The examples are illustrative, and none of this is legal advice.',
        ],
      },
      {
        heading: 'The parts that do bind you',
        blocks: [
          {
            type: 'list',
            items: [
              '**No-shop, or exclusivity.** The company stops looking for other investors for a set time. A guide by Hustle Fund to the December 2026 model term sheet from the National Venture Capital Association (NVCA) says the model shows 45 days in brackets, which means the number is open to negotiation.',
              '**Confidentiality.** The terms stay private. The same guide notes that the model form restricts what the company can disclose, and does not include a matching promise from the investor.',
            ],
          },
          'Signing starts the clock on both. A founder who wants to compare offers has to do it before that moment.',
        ],
      },
      {
        heading: 'The price terms',
        blocks: [
          {
            type: 'list',
            items: [
              '**Pre-money valuation.** What the company is said to be worth before the new money goes in.',
              '**Post-money valuation.** Pre-money plus the investment. Mercury’s example: 2 million dollars invested at 10 million pre-money gives 12 million post-money, so the investor owns about 16.7%.',
              '**Option pool.** Shares set aside for employees. Mercury says the pool almost always comes out of the pre-money valuation, with 10% typical at seed and 10% to 15% at Series A.',
            ],
          },
          'The pool changes the price more than it seems to. Take the same 2 million at 10 million pre-money, and add a new pool equal to 10% of the company after the round. The investor still owns 16.7%. The pool takes 10%. The existing holders are left with 73.3%, not 83.3%.',
          'That missing 10% belongs to the existing holders alone. So a higher valuation with a larger pool can leave them with less than a lower valuation with a smaller one.',
        ],
      },
      {
        heading: 'The terms that decide who gets paid',
        blocks: [
          {
            type: 'list',
            items: [
              '**Liquidation preference.** The investor’s right to get money back before common shareholders when the company is sold or wound down. Carta, Mercury and the NVCA model all point to the same standard: 1x, non-participating. The investor takes back the amount invested or converts and takes its percentage, whichever is more.',
              '**Participation.** A participating investor does both. It takes its money back first and then shares in what is left. Mercury suggests pushing back on this, and on any multiple above 1x.',
              '**Dividends.** Non-cumulative dividends are paid only if the board declares them. Mercury calls that standard. Cumulative dividends build up every year whether or not anyone declares them, and tend to appear in weaker markets.',
            ],
          },
          'Suppose an investor put in 5 million dollars for 20%, and the company sells for 15 million. With a 1x non-participating preference, 20% of the sale is 3 million, so the investor takes its 5 million back instead. Common holders share 10 million.',
          'Make it participating. The investor takes 5 million, then 20% of the remaining 10 million. That is 7 million in total, and 8 million for everyone else. One word moved 2 million dollars.',
        ],
      },
      {
        heading: 'The terms that protect a stake later',
        blocks: [
          {
            type: 'list',
            items: [
              '**Anti-dilution.** If a later round is priced lower, the investor’s conversion price is adjusted. Mercury calls broad-based weighted average the most founder-friendly version, and full ratchet the investor-friendly one.',
              '**Pro rata rights.** The right to invest in the next round to keep the same ownership percentage. Under the NVCA model it is given to larger holders, called Major Investors, above a share count the parties choose.',
              '**Conversion.** Preferred stock can turn into common stock. Conversion is usually required at an IPO that meets a minimum size, or when a set share of preferred holders agrees.',
              '**Pay-to-play.** Investors who skip a later round can lose some of their preferred rights.',
            ],
          },
        ],
      },
      {
        heading: 'The terms about control',
        blocks: [
          {
            type: 'list',
            items: [
              '**Board seats.** Carta describes a common early setup of four: two for founders, one for the lead investor and one for an independent member both sides accept. Mercury describes five at Series A, with two founders, one or two investors, and one or two independents.',
              '**Protective provisions.** A list of actions that need the investors’ consent, even if the board approves. Typical items are selling the company, issuing new stock, taking on significant debt, changing the charter and changing the size of the board.',
              '**Drag-along.** If the required holders approve a sale, the rest must go along. Mercury says founders often want a high approval threshold here, such as 75% to 80% of all shares.',
              '**Information rights.** Regular financial reports, and sometimes the right to inspect the books.',
            ],
          },
          'Protective provisions are worth reading slowly. Consent to sell the company is expected. Consent over the annual budget or executive pay reaches into daily operations, and Mercury suggests pushing back on it.',
        ],
      },
      {
        heading: 'The terms about people and process',
        blocks: [
          {
            type: 'list',
            items: [
              '**Founder vesting.** Founders earn their own shares over time, commonly four years with a one-year cliff. A founder who has already worked on the company for two years can ask for credit.',
              '**Registration rights.** Rules for selling the investor’s shares to the public one day. They do not promise that day will come.',
              '**Legal fees.** In the NVCA model the company pays reasonable expenses of one investor counsel at closing, with an optional cap. Ask for the cap.',
              '**Closing conditions.** What has to be finished before the money moves. Carta says due diligence for a Series A typically takes four to six weeks.',
            ],
          },
        ],
      },
      {
        heading: 'How to read one in ten minutes',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'Work out the ownership table',
                text: 'Put the investment, the pre-money valuation and the pool into a small table and write down what each person owns after closing.',
              },
              {
                title: 'Run a low sale',
                text: 'Pick a sale price below the post-money valuation and see who gets what. Preferences matter most there.',
              },
              {
                title: 'List who can say no',
                text: 'Write down every decision that needs investor consent, and who gives it.',
              },
              {
                title: 'Check the dates',
                text: 'How long is the no-shop, and is the expected closing date inside it?',
              },
            ],
          },
          {
            type: 'callout',
            title: 'Questions to ask before signing',
            text: 'Is the pool counted before or after the money? Is the preference 1x and non-participating? Which decisions need investor consent? How long is the no-shop? Is there a cap on the investor’s legal fees?',
          },
          'A lawyer who works on venture rounds should read it before you sign. The terms agreed here tend to become the starting point for every later round.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'A round often runs through many chats at once: one investor on WhatsApp, another on LinkedIn, the team on Slack. In Merger, the messaging accounts you connect sit in one inbox, introductions can be saved to the Rolodex linked to the message they came from, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to review.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'Carta, Term sheets (October 7, 2026)',
        href: 'https://carta.com/learn/startups/fundraising/term-sheets/',
        accessed: '2026-12-17',
      },
      {
        label: 'Mercury, The venture capital term sheet (updated May 25, 2026)',
        href: 'https://mercury.com/blog/the-venture-capital-term-sheet',
        accessed: '2026-12-17',
      },
      {
        label: 'Hustle Fund, NVCA term sheet: an investor’s guide (December 11, 2026)',
        href: 'https://www.hustlefund.vc/post/nvca-term-sheet-guide-for-investors',
        accessed: '2026-12-17',
      },
    ],
  },
  {
    slug: 'business-broker-vs-ma-advisor-vs-investment-banker-who-sells-what-and-how-each-is-paid',
    type: T.comparison,
    audience: 'Business owners, brokers and buyers',
    title: 'Business broker vs M&A advisor vs investment banker: who sells what, and how each is paid',
    description:
      'Business broker, M&A advisor or investment banker? Compare typical deal sizes, fees, buyers and sale process, with illustrative math and questions to ask.',
    dek: 'All three sell companies for a living. They differ in the size of company they take, the way they find buyers and the way they charge. The titles overlap, so compare the work and not the business card.',
    published: '2026-12-17',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'The short version',
        blocks: [
          'A business broker usually sells small, owner-run companies, often by listing them. An M&A advisor usually sells larger private companies by contacting a chosen set of buyers. An investment banker runs the biggest and most complex sales, and may also raise capital.',
          'No rule fixes the lines between them. The sources below disagree on the cutoffs, and several are written by firms that sell companies themselves. Treat every range as a starting point. The focus is the United States, the math is illustrative, and none of this is legal advice.',
          {
            type: 'table',
            head: ['', 'Business broker', 'M&A advisor', 'Investment banker'],
            rows: [
              ['Typical size', 'EBITDA of about 250,000 to 2 million dollars (Axial)', 'EBITDA of 1 million and up (Axial); deals of 5 to 75 million (Exit Promise)', 'Often 100 million and up (Exit Promise), though other sources go much lower'],
              ['Success fee', 'Commonly 10% to 12% (Exit Promise)', 'About 2% to 6%, falling as size grows (Exit Promise)', 'About 1% to 2% above 100 million (Exit Promise)'],
              ['Upfront fee', 'Often none, sometimes a modest one', 'Usually a retainer', 'Usually a retainer, often with a minimum success fee'],
              ['How buyers are found', 'Public listings and existing contacts', 'Outreach to a chosen list', 'Targeted outreach with bid deadlines'],
              ['Usual buyers', 'Individuals, searchers, local operators', 'Strategic buyers and investors', 'Strategic acquirers, private equity, family offices'],
            ],
          },
        ],
      },
      {
        heading: 'How a business broker works',
        blocks: [
          'The broker prepares a short profile that hides the company’s name, posts it on listing sites and sends it to a large group of buyers. Interested people get in touch, sign a confidentiality agreement and learn more. PCE, an investment bank, describes the broker’s process as sequential: talks with one or a few buyers at a time.',
          'That suits a company an individual could buy and run, such as a shop, a trades business or a small agency. The buyer pool is wide and hard to list by name, so public marketing makes sense.',
          'The broker is usually paid only when the sale closes. This keeps the cost low for the owner up front. It also means the broker’s time is limited, because unsold listings pay nothing.',
        ],
      },
      {
        heading: 'How an M&A advisor works',
        blocks: [
          'An advisor builds a list of likely buyers and approaches them directly. The company is written up in a longer document, the confidential information memorandum, which Exit Promise says can take weeks or even months to prepare. Buyers are then given a date to send a letter of interest, so offers arrive together and can be compared.',
          'Axial reports that just over 70% of M&A advisors charged some kind of engagement fee in 2023. Exit Promise puts a typical upfront retainer at 25,000 to 50,000 dollars and adds that most firms set a minimum success fee.',
        ],
      },
      {
        heading: 'How an investment banker works',
        blocks: [
          'The process looks like the advisor’s, with more people and more structure. Teasers go out without the company’s name, buyers sign an NDA, and deadlines are set to keep several bidders moving at once. PCE says the goal of those deadlines is competitive tension.',
          'The entry point is the most disputed number in this comparison. Exit Promise says most investment banks will not take a deal under 100 million dollars. An older For Dummies excerpt puts the line at 10 million of revenue. PCE says there is no universal threshold, and that complexity and the type of buyer matter more.',
        ],
      },
      {
        heading: 'The same sale, priced three ways',
        blocks: [
          'Illustrative fees at the rates above. Real agreements differ.',
          {
            type: 'list',
            items: [
              '**A 1 million dollar sale with a broker at 10%.** The fee is 100,000 dollars, due at closing.',
              '**An 8 million dollar sale with an advisor at 5%.** The success fee is 400,000. If a 40,000 retainer was paid and the agreement credits it, 360,000 is due at closing.',
              '**A 150 million dollar sale with a bank at 1.5%.** The fee is 2.25 million.',
            ],
          },
          'The percentage falls while the fee in dollars rises. That is why minimum fees matter. Suppose an advisor has a minimum of 300,000 and the company sells for 4 million. At 5% the fee would be 200,000, but the owner pays 300,000, which is 7.5%.',
        ],
      },
      {
        heading: 'Do they need a license?',
        blocks: [
          'Selling a company can mean selling its stock, and stock is a security. People who do that for a fee may have to register as broker-dealers. Since March 29, 2023, a federal exemption covers many sales of smaller private companies.',
          'Foley Hoag’s July 2026 summary gives the main limits. The company must not report publicly, and in the fiscal year before the broker was hired it must have had EBITDA under 25 million dollars or gross revenue under 250 million. The buyer must end up controlling and actively running the business.',
          'Some activities fall outside the exemption. They include holding the buyer’s or seller’s money, providing the financing, putting together a group of buyers, and representing both sides without written disclosure and consent.',
          'The exemption is federal only. States have their own rules, and some may ask for registration or a notice filing. An owner can simply ask the adviser which rule they rely on, and check the answer with a lawyer.',
        ],
      },
      {
        heading: 'Which one fits',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'Picture the buyer',
                text: 'If it is a person who will run the business, start with brokers. If it is a company or a fund, start with advisors.',
              },
              {
                title: 'Look at the earnings',
                text: 'Between about 1 and 2 million dollars of EBITDA, brokers and advisors overlap. Talk to both.',
              },
              {
                title: 'Ask how public it can be',
                text: 'A listing hides the name, but staff and competitors may still guess. Direct outreach reaches fewer people.',
              },
              {
                title: 'Compare total cost',
                text: 'Work out the fee in dollars at a low, middle and high price, including the retainer and the minimum.',
              },
            ],
          },
          {
            type: 'callout',
            title: 'Questions to ask any of them',
            text: 'What have you sold in my industry and size in the past two years? Who exactly will work on this? Is the retainer credited against the success fee? What is the minimum? How long is the agreement, and what do I owe if I sell to someone you introduced after it ends?',
          },
        ],
      },
      {
        heading: 'If you are the buyer',
        blocks: [
          'The type of seller’s adviser tells you what to expect. With a broker you may be the only serious buyer for a while, and speed and proof of funds count. With an advisor or a bank, expect deadlines, other bidders and less room to ask for time. In each case the adviser is hired and paid by the seller.',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'Whoever sells the company, the early conversations tend to happen in chats: a buyer on LinkedIn, an owner on WhatsApp, a co-broker on Telegram. In Merger, the messaging accounts you connect sit in one inbox, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to review and approve onto the Deal Desk, with the conversation attached.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'Axial, Business broker vs M&A advisor (updated June 20, 2025)',
        href: 'https://www.axial.net/forum/business-broker-vs-ma-advisor/',
        accessed: '2026-12-17',
      },
      {
        label: 'Exit Promise, Business sale advisor (updated November 11, 2024)',
        href: 'https://exitpromise.com/business-sale-advisor/',
        accessed: '2026-12-17',
      },
      {
        label: 'PCE, Business broker vs investment banker (updated August 24, 2026)',
        href: 'https://www.pcecompanies.com/resources/business-broker-vs-investment-banker',
        accessed: '2026-12-17',
      },
      {
        label: 'For Dummies, M&A business brokers and investment bankers (March 26, 2016)',
        href: 'https://www.dummies.com/article/business-careers-money/business/mergers-acquisitions/ma-business-brokers-and-investment-bankers-177781',
        accessed: '2026-12-17',
      },
      {
        label: 'Foley Hoag, The M&A broker exemption (July 30, 2026)',
        href: 'https://foleyhoag.com/news-and-insights/publications/alerts-and-updates/2026/july/the-m-a-broker-exemption/',
        accessed: '2026-12-17',
      },
    ],
  },
  // ── 2026-12-18 ───────────────────────────────────────────────────────────
  {
    slug: 'section-363-sale-walkthrough-buying-a-company-out-of-bankruptcy',
    type: T.useCase,
    audience: 'Business buyers, private equity and M&A advisors',
    title: 'Section 363 sale walkthrough: buying a company out of bankruptcy',
    description:
      'An illustrative walkthrough of a Section 363 bankruptcy sale: the first bid, the break-up fee, the auction, the contracts you keep, and what the sale order protects.',
    dek: 'A competitor files for Chapter 11 and its business is for sale. A walkthrough of how the first bidder sets the floor, why everyone else gets a turn, and what the winner really takes home.',
    published: '2026-12-18',
    readMinutes: 7,
    illustrative: true,
    sections: [
      {
        heading: 'The deal',
        blocks: [
          'Marcus runs a regional packaging distributor. One of his competitors, a company with two warehouses and about 30 million dollars of sales, has run out of cash and is about to file for Chapter 11. Its banker messages Marcus on LinkedIn: would he bid for the business?',
          'In the United States a company in bankruptcy can sell its assets under Section 363 of the Bankruptcy Code. The sale happens in public, with a judge’s approval, and usually quickly. Troutman Pepper Locke says these sales often happen between 45 and 90 days after the case is filed.',
          'This walkthrough follows one sale from the first call to closing. The names and figures are illustrative, courts differ, and none of this is legal advice.',
        ],
      },
      {
        heading: 'Step 1: decide whether to go first',
        blocks: [
          'The seller wants a buyer signed up before the filing. That first bidder is called the stalking horse. Its offer sets the floor, and everyone else has to beat it.',
          'Going first has a cost. Marcus will pay lawyers and accountants to study the business, and then his price will be shown to his competitors. So he asks for two protections, which the court has to approve.',
          {
            type: 'list',
            items: [
              '**A break-up fee.** Goodwin’s 2024 primer puts it typically at 3% to 5% of the stalking horse’s price, and notes that many bankruptcy courts, including Delaware, cap it at 3% of the cash price.',
              '**Expense reimbursement.** His legal costs are paid back up to a cap if somebody else wins.',
            ],
          },
          'Marcus offers 10 million dollars in cash. His break-up fee is 3%, or 300,000, and his expenses are covered up to 150,000. If he loses, he is owed up to 450,000 for having gone first.',
        ],
      },
      {
        heading: 'Step 2: the court sets the rules',
        blocks: [
          'The company files its case and asks the judge to approve the bidding procedures. Goodwin says that hearing is typically at least 21 days after the request is filed. The procedures are the rulebook for the sale: what a bid must contain, when bids are due, how contracts will be handled, and the dates of the auction and the sale hearing.',
          'They also set the minimum overbid. Here the first competing bid must be at least 10.55 million dollars. That covers Marcus’s 10 million, the 450,000 he could be owed, and 100,000 on top, so that the company is better off even after paying him.',
        ],
      },
      {
        heading: 'Step 3: other buyers qualify',
        blocks: [
          'Not everyone can walk into the auction. According to Goodwin, a qualified bid usually includes:',
          {
            type: 'list',
            items: [
              'A signed purchase agreement that stays open until a sale closes.',
              'A refundable deposit, usually 5% to 10% of the price.',
              'Proof that the bidder can pay.',
              'A list of the contracts the bidder wants to take over.',
              'Statements that the bid does not depend on financing or more diligence, that the bidder has not colluded with anyone, and that it will serve as the back-up bidder if it comes second.',
            ],
          },
          'Read that list again as a buyer. There is no financing condition and no second look at the books. The work has to be finished before the deadline.',
          'One other distributor qualifies. So does a possible bidder with no need for cash: the company’s bank. A secured lender can generally bid the debt it is owed instead of money, which is called a credit bid. The bank is owed 8 million dollars, less than Marcus’s offer, so it stays out and waits to be paid.',
        ],
      },
      {
        heading: 'Step 4: the auction',
        blocks: [
          'The company announces the leading bid, and the bidders raise it in set steps. The goal is the highest or otherwise best offer. Troutman notes that a lower cash offer sometimes wins, although it is unusual. A bid that takes on more of the company’s contracts or can close sooner may be worth more than a slightly bigger check.',
          {
            type: 'table',
            head: ['Round', 'Bidder', 'Cash bid, in dollars'],
            rows: [
              ['Opening', 'Marcus', '10 million'],
              ['1', 'Rival distributor', '10.55 million'],
              ['2', 'Marcus', '10.8 million'],
              ['3', 'Rival distributor', '11 million'],
              ['4', 'Marcus', '11.2 million'],
            ],
          },
          'The rival stops. Marcus wins at 11.2 million, and the rival becomes the back-up bidder. Since he won, no break-up fee is paid. Had he stopped at 10.8 million, he would have gone home with his fee and his expenses, and without the company.',
        ],
      },
      {
        heading: 'Step 5: choose the contracts',
        blocks: [
          'This is the part first-time buyers underestimate. Marcus is buying assets, and he can pick which contracts come with them. Many contracts say they cannot be assigned without consent. In bankruptcy those clauses are generally unenforceable, with exceptions.',
          'There is a price. Past defaults on each contract he takes have to be fixed, which is called the cure. He also has to show the other side that he can perform from now on. The parties to those contracts are told the cure amount and get a deadline to object.',
          {
            type: 'list',
            items: [
              'Warehouse lease, two months of rent overdue: 90,000 dollars.',
              'Forklift lease: 15,000.',
              'Supply agreement with the largest vendor: 140,000.',
              'Total cure: 245,000.',
            ],
          },
          'The second warehouse is half empty, so he leaves that lease behind. Who pays the cure is part of the negotiation. Here it is Marcus, so his real price is 11.445 million dollars before his own fees.',
        ],
      },
      {
        heading: 'Step 6: the sale hearing',
        blocks: [
          'The hearing usually comes within days of the auction. The company has to show a sound business reason for the sale, and that the winning bid was the highest or best offer, reached in good faith and at arm’s length. Creditors and landlords can object.',
          'If the judge approves, the sale order is the document Marcus has been paying for. It does three things:',
          {
            type: 'list',
            items: [
              '**Clean title.** The assets can be sold clear of liens and claims when one of the legal conditions is met. The old liens generally attach to the sale money, so the bank is paid from that.',
              '**Protection on appeal.** If the court finds that Marcus bought in good faith, undoing the sale later becomes very hard unless somebody obtained a stay first.',
              '**A record of a fair process.** The order usually says the price was fair and nobody colluded. A court can unwind a sale that bidders rigged.',
            ],
          },
          'Bankruptcy rules pause a sale order for 14 days, but Troutman says courts often waive that, and sales often close within a day or so of approval.',
        ],
      },
      {
        heading: 'What the order does not do',
        blocks: [
          'Clear of claims does not mean clear of everything. Between them, Goodwin and the National Law Review list claims that may survive, including environmental, pension, product liability and some intellectual property claims. Notice matters too. A creditor who was never told about the sale may have a way to challenge it.',
          'The other gap is recourse. Assets are sold as is, with few promises and no indemnity after closing. In an ordinary purchase, a seller who was wrong about the inventory might owe money back. Here there is nobody to send the bill to. Marcus priced that in when he bid.',
          {
            type: 'callout',
            title: 'Questions to ask before you bid',
            text: 'Can I finish diligence before the bid deadline? What would it cost to cure the contracts I need? Who holds the first lien, and could they credit bid? Which liabilities could follow the assets anyway? What is my limit, fees and cure included?',
          },
        ],
      },
      {
        heading: 'The point',
        blocks: [
          'A buyer in a 363 sale trades one kind of safety for another. It gives up the indemnity, the second look and the private negotiation. It gets speed, a choice of contracts and a court order. That trade works best for a buyer who already knows the business, which is why the first call so often goes to a competitor.',
          'For another route through a court, see [buying a property from a court-appointed receiver](/playbooks/receivership-sale-walkthrough-buying-a-property-from-a-court-appointed-receiver).',
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'A sale this fast runs on messages: a banker on LinkedIn, a landlord on WhatsApp, the deal team on Slack. In Merger, the messaging accounts you connect sit in one inbox, and with your own Anthropic API key Claude can flag a conversation as a possible deal for you to review and approve onto the Deal Desk, with the conversation attached.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'Goodwin, Top 10 questions about bankruptcy sales (May 29, 2024)',
        href: 'https://goodwinlaw.com/en/insights/publications/2024/05/insights-finance-frg-top-10-questions-about-bankruptcy-sales',
        accessed: '2026-12-18',
      },
      {
        label: 'Troutman Pepper Locke, What is a Section 363 bankruptcy sale and how does the process work? (December 7, 2023)',
        href: 'https://www.troutman.com/insights/what-is-a-section-363-bankruptcy-sale-and-how-does-the-process-work/?pdf=display',
        accessed: '2026-12-18',
      },
      {
        label: 'National Law Review, The practical guide to a 363 asset sale (October 20, 2025)',
        href: 'https://natlawreview.com/article/practical-guide-363-asset-sale',
        accessed: '2026-12-18',
      },
      {
        label: 'Mayer Brown, Section 363 sales considerations (April 23, 2025)',
        href: 'https://www.mayerbrown.com/en/pdf/insights/publications/2025/04/section-363-sales-considerations',
        accessed: '2026-12-18',
      },
    ],
  },
  {
    slug: 'how-regulation-crowdfunding-works-raising-money-from-the-public-online',
    type: T.guide,
    audience: 'Founders, small business owners and early-stage investors',
    title: 'How Regulation Crowdfunding works: raising money from the public online',
    description:
      'A step-by-step guide to a US Regulation Crowdfunding raise: the 5 million dollar cap, Form C, investor limits, the target and deadline, and the reports owed afterward.',
    dek: 'Most private raises are closed to ordinary investors. This one is open to them, with limits on both sides. Here is how a raise runs, from the first post to the annual report.',
    published: '2026-12-18',
    readMinutes: 7,
    illustrative: false,
    sections: [
      {
        heading: 'The idea in one paragraph',
        blocks: [
          'In the United States, a company that sells shares or notes must register the sale with the Securities and Exchange Commission (SEC) or fit an exemption. Regulation Crowdfunding is one of those exemptions. A company can raise up to 5 million dollars in any 12 months, through a registered website, from people who do not have to be wealthy.',
          'The figures below come from the SEC’s guidance and the rule text as read on December 18, 2026. They are adjusted from time to time, so check the current rule before relying on one. The examples are illustrative, and this is not legal or investment advice.',
        ],
      },
      {
        heading: 'Step 1: check that the company qualifies',
        blocks: [
          'Some companies cannot use it. The SEC’s list includes:',
          {
            type: 'list',
            items: [
              'Companies not organized in the United States.',
              'Companies that already file public reports with the SEC.',
              'Certain investment companies.',
              'Companies disqualified because of past misconduct by the people behind them.',
              'Companies that used the exemption before and did not file their annual reports in the last two years.',
              'Companies with no specific business plan, or whose plan is to merge with a company they have not identified.',
            ],
          },
          'That last one matters to dealmakers. A shell raising money to go and find an acquisition does not fit.',
        ],
      },
      {
        heading: 'Step 2: pick one platform',
        blocks: [
          'The whole raise has to run through a single online platform. The platform must be a broker-dealer or a funding portal, registered with the SEC and with FINRA, which oversees brokers. A company cannot take investments through its own website, and it cannot run the same raise on two platforms.',
          'Before choosing, ask what the platform charges, whether it takes part of its fee in securities, and what it needs from you before launch.',
        ],
      },
      {
        heading: 'Step 3: prepare Form C',
        blocks: [
          'Form C is the disclosure document. It is filed with the SEC and shown to investors on the platform. It covers the business, the officers and directors, anyone who owns 20% or more, how the money will be used, the price or how it will be set, the target amount, the deadline, deals with insiders, and the company’s financial condition.',
          'The financial statements depend on the size of the raise, counting what the company has raised this way over the past 12 months.',
          {
            type: 'table',
            head: ['Amount, in dollars', 'Financial statements'],
            rows: [
              ['124,000 or less', 'Certified by the chief executive, with certain tax return figures'],
              ['Over 124,000, up to 618,000', 'Reviewed by an independent accountant'],
              ['Over 618,000, up to 1,235,000, first raise', 'Reviewed'],
              ['Over 618,000, not the first raise', 'Audited'],
              ['Over 1,235,000', 'Audited'],
            ],
          },
          'If better statements already exist, such as an audit, they generally have to be used. A review costs less than an audit, so many first raises are sized with that line in mind.',
        ],
      },
      {
        heading: 'Step 4: be careful what you post',
        blocks: [
          'Before filing, a company may ask the public whether there is interest. The message has to say that no money is being asked for, that none will be accepted, and that saying yes commits nobody to anything. Those materials are then filed with Form C.',
          'After launch, an ad that mentions the terms has to stay short. It can say that the raise is happening, name the platform and link to it, give the terms, and describe the business briefly. The full story belongs on the platform, where every investor sees the same thing. Anyone paid to promote the raise has to disclose it each time.',
        ],
      },
      {
        heading: 'Step 5: know how much each person can invest',
        blocks: [
          'Investors who are not accredited have a limit. It covers everything they invest through Regulation Crowdfunding in 12 months, across all companies.',
          {
            type: 'list',
            items: [
              '**Income or net worth under 124,000 dollars:** the greater of 2,500 dollars, or 5% of whichever is higher, income or net worth.',
              '**Both at 124,000 or more:** 10% of whichever is higher, up to 124,000 in total.',
              '**Accredited investors:** the rule sets no such limit.',
            ],
          },
          'Two examples. Ana earns 80,000 a year and has a net worth of 50,000. Her limit is 5% of 80,000, or 4,000 dollars. Ben earns 150,000 and has a net worth of 300,000. His limit is 10% of 300,000, or 30,000. A primary home does not count toward net worth here.',
        ],
      },
      {
        heading: 'Step 6: run to the target and the deadline',
        blocks: [
          'Every raise has a target amount and a deadline. Say a bakery sets a target of 150,000 dollars, agrees to accept up to 600,000, and gives itself 90 days.',
          {
            type: 'steps',
            items: [
              {
                title: 'Commitments come in',
                text: 'An investor can cancel for any reason until 48 hours before the deadline. Until then, a commitment is not final.',
              },
              {
                title: 'Something important changes',
                text: 'The bakery loses its main location. It has to amend the filing, and every investor must confirm again within five business days. Anyone who does not is cancelled and refunded.',
              },
              {
                title: 'It reaches the target early',
                text: 'The bakery can close before day 90, but only if the raise has been open at least 21 days and investors get at least five business days’ notice of the new date.',
              },
              {
                title: 'It misses the target',
                text: 'If the raise is not completed, investors get their money back. The company does not keep a partial amount.',
              },
            ],
          },
          'That is why the target is usually set well below what the company hopes for. It should be the smallest amount that makes the plan work, because the company may have to carry it out with exactly that.',
        ],
      },
      {
        heading: 'Step 7: plan for a long list of owners',
        blocks: [
          'Suppose 400 people invest an average of 1,000 dollars. The bakery has 400,000 dollars and 400 new names to keep informed. Later investors may ask how those holders vote and who speaks for them.',
          'One answer is a crowdfunding vehicle, a separate entity that holds the investment so that a single name appears on the company’s ownership list. The company and the vehicle file one Form C together. Whether it suits a raise is a question for a securities lawyer.',
          'Investors should plan for a long wait. The securities generally cannot be resold for a year, with exceptions such as a sale back to the company or to an accredited investor. After that there may still be no buyer.',
        ],
      },
      {
        heading: 'After the raise: the yearly report',
        blocks: [
          'The company files an annual report, Form C-AR, within 120 days of the end of its fiscal year and posts it on its website. It does not need an audit or a review for this. Missing it can shut the company out of raising this way again.',
          'The duty can end. Common ways out are having filed at least one report with fewer than 300 holders of record, or having filed three with total assets of 10 million dollars or less.',
        ],
      },
      {
        heading: 'When it fits',
        blocks: [
          'It suits a company whose customers would like to own a piece of it, and which can explain itself to strangers in plain language. It suits a company less well when a handful of investors could fund the whole round, since a private placement then means fewer owners and less public disclosure. Our guide to [what a private placement memorandum contains](/playbooks/private-placement-memorandum-sections-explained-what-a-syndication-investor-reads) covers that side.',
          {
            type: 'callout',
            title: 'Questions to settle before launch',
            text: 'What is the smallest amount that makes the plan work? Which financial statements will we need, and how long will they take? What does the platform charge? Who will answer investor questions every day? Who will write the annual report next spring?',
          },
        ],
      },
      {
        heading: 'Where Merger fits',
        blocks: [
          'The raise itself has to happen on the platform. The conversations around it, with lawyers, accountants, partners and future investors, happen across WhatsApp, LinkedIn and Slack. In Merger, the messaging accounts you connect sit in one inbox, and introductions can be saved to the Rolodex, linked to the message they came from.',
          WORTH_KNOWING,
        ],
      },
    ],
    sources: [
      {
        label: 'SEC, Regulation Crowdfunding: guidance for issuers (updated July 21, 2025)',
        href: 'https://www.sec.gov/resources-small-businesses/regulation-crowdfunding-guidance-issuers',
        accessed: '2026-12-18',
      },
      {
        label: 'eCFR, 17 CFR 227.100, Crowdfunding exemption and requirements',
        href: 'https://www.ecfr.gov/current/title-17/chapter-II/part-227/subpart-A/section-227.100',
        accessed: '2026-12-18',
      },
      {
        label: 'eCFR, 17 CFR 227.304, Completion of offerings, cancellations and reconfirmations',
        href: 'https://www.ecfr.gov/current/title-17/chapter-II/part-227/subpart-C/section-227.304',
        accessed: '2026-12-18',
      },
      {
        label: 'Investor.gov, Updated investor bulletin on crowdfunding investment limits (October 14, 2022)',
        href: 'https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-53',
        accessed: '2026-12-18',
      },
    ],
  },

  // ── 2026-11-06 ───────────────────────────────────────────────────────────
  {
    slug: 'co-brokers-splitting-one-business-sale-across-messaging-apps',
    type: T.useCase,
    audience: 'Business brokers',
    title: 'How two co-brokers keep one business sale straight when the buyers are on three different apps',
    description:
      'An illustrative walkthrough: two brokers split a business sale, the buyers write on WhatsApp, Telegram and LinkedIn, and one record keeps who said what to whom.',
    dek: 'A shared listing, a split fee and a buyer who asks both brokers the same question on the same afternoon. A walkthrough of keeping one story when the deal has two voices.',
    published: '2026-11-06',
    readMinutes: 7,
    illustrative: true,
    sections: [
      {
        heading: 'The listing',
        blocks: [
          'Marcus is a business broker who mostly sells home services companies. A broker he has worked with twice before, Lena, has a seller who owns a commercial cleaning company with three regional contracts. Lena has the seller. Marcus has a list of buyers who have been asking for exactly this kind of business. They agree to co-broker the sale and split the fee.',
          'The arrangement is common and sensible. It also means the deal now has two brokers talking to the same buyers, and those buyers have their own habits. One private buyer prefers WhatsApp. A search funder Marcus met last year messages on LinkedIn. A small holding company runs everything through a Telegram chat with its two partners.',
          'Lena talks to the seller on WhatsApp. Marcus and Lena talk to each other on Signal. Within a week the sale is spread across four apps and two phones.',
        ],
      },
      {
        heading: 'Where it usually breaks',
        blocks: [
          {
            type: 'list',
            items: [
              '**Two answers to one question.** The search funder asks Marcus on LinkedIn whether the largest contract renews next year. The same afternoon he asks Lena on WhatsApp. Marcus says it renews in March. Lena says the seller is still negotiating. Both are partly right, and the buyer now trusts neither answer.',
              '**Nobody knows who sent what.** Lena sent the teaser to the holding company. Marcus, not knowing, sends it again a day later with a slightly older revenue figure.',
              '**The seller hears about buyers second hand.** The seller asks Lena where things stand. Lena has to ask Marcus, who has to scroll three apps to answer.',
              '**Promises get split.** Marcus told the private buyer he would send the customer concentration numbers by Friday. Lena does not know he promised it, and the seller is waiting on Lena to ask for them.',
            ],
          },
          'None of this comes from bad brokers. It comes from two people working one deal in a set of apps that were never meant to hold a shared record.',
        ],
      },
      {
        heading: 'Agree the split before the first buyer message',
        blocks: [
          'The most useful thing Marcus and Lena do happens before any software. They spend fifteen minutes on Signal agreeing who answers what.',
          {
            type: 'list',
            items: [
              '**Seller questions go through Lena.** She owns that relationship, and the seller hears one voice.',
              '**Buyer outreach and buyer questions go through Marcus.** If a buyer asks Lena directly, she answers with one line: “Good question, Marcus will come back to you today with the exact answer.”',
              '**Numbers come from one document.** The teaser and the summary financials have a version date. Nobody quotes a figure that is not in the current version.',
              '**One update a week to each other.** Friday, in the Signal thread: which buyers are active, what each one asked, what each broker promised.',
            ],
          },
          'This turns two voices into one story. The rest is keeping Marcus’s side of that story in one place so he can actually honor the split.',
        ],
      },
      {
        heading: 'Marcus’s side, in one workspace',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: 'Every buyer thread in one list',
                text: 'Marcus connects the WhatsApp, Telegram, LinkedIn and Signal accounts he already uses. The private buyer, the search funder, the holding company chat and his thread with Lena sit in one inbox. He replies from Merger, and each reply goes out in the app the buyer chose.',
              },
              {
                title: 'The sale, filed once',
                text: 'With his own Anthropic API key connected, Claude flags the search funder’s message about the contract renewal as a possible deal. Marcus reviews it and approves it onto his Deal Desk as the cleaning company sale. The holding company chat and the private buyer thread are attached to the same deal, so the conversations sit together whichever app they came from.',
              },
              {
                title: 'The people, saved with their source',
                text: 'Lena, the search funder and each partner at the holding company become Rolodex contacts, each linked to the message they came from. When the holding company’s second partner joins the Telegram chat a week later, Marcus saves him the same way.',
              },
              {
                title: 'Promises written as next steps',
                text: 'The customer concentration numbers become the deal’s next step, with Friday as the date. On Friday’s Signal update, Marcus can tell Lena exactly what he owes and to whom, because it is written on the deal instead of buried in a LinkedIn thread.',
              },
            ],
          },
          'Merger does not merge two brokers’ accounts or share Marcus’s inbox with Lena. It gives Marcus one place for his half of the deal, which is what lets him keep the agreement they made.',
        ],
      },
      {
        heading: 'What changes for the buyers',
        blocks: [
          'From the buyers’ side, very little looks different. They still write in the app they prefer. What changes is the quality of the answers. The search funder gets one renewal answer, with the condition attached: the contract renews in March if the seller signs the extension under discussion. The holding company gets the current teaser once. The private buyer gets the numbers on Friday, as promised.',
          'Buyers notice consistency. In a co-brokered sale, the fastest way to lose a serious buyer is to make him wonder which broker is telling the truth. The fastest way to keep one is to make the two brokers sound like one desk.',
        ],
      },
      {
        heading: 'What to write down for a co-brokered deal',
        blocks: [
          {
            type: 'list',
            items: [
              '**Who owns which relationship.** Seller, each buyer, any lender or advisor. One name per relationship.',
              '**Which version of the numbers is current.** A date on the teaser and the financial summary, and a rule that nobody quotes from an older one.',
              '**What each buyer has received.** Teaser, summary, NDA, data room access. Write the date each one went out and who sent it.',
              '**What each broker promised.** One line per promise, with a date.',
              '**When you update each other.** A fixed time, in a fixed thread.',
            ],
          },
          'Five lines per deal. That is enough to stop the double send and the conflicting answer, which are the two mistakes buyers remember.',
        ],
      },
      {
        heading: 'Questions brokers usually ask',
        blocks: [
          '**Does my co-broker need Merger too?** No. Each broker runs their own side. Merger keeps your conversations, your contacts and your deal together. The agreement on who answers what is between the two of you.',
          '**Can Claude tell which broker should answer?** No. Claude can flag messages that look like possible deals and show the message behind each flag. Deciding who answers, and what to say, stays with you.',
          '**What if a buyer insists on talking to both of us?** Then answer together in one thread, in the app the buyer prefers, so there is one written answer instead of two.',
        ],
      },
      {
        heading: 'The short version',
        blocks: [
          'A co-brokered sale works when it has one story. Agree who answers what, date the numbers, write down every promise and update each other at a fixed time. Then keep your side of the deal in one place, so the agreement survives a busy week. For the weekly rhythm, see [how to run a 30-minute deal review](/playbooks/run-a-weekly-deal-review-from-your-messages), and for the habit that makes promises visible, [write a next step for every deal](/playbooks/write-a-next-step-for-every-deal).',
          WORTH_KNOWING,
        ],
      },
    ],
  },

  {
    slug: 'answer-a-reference-request-from-a-buyer-in-chat',
    type: T.guide,
    audience: 'All dealmakers',
    title: 'A buyer asks for references in chat. How to answer the same day without scrambling',
    description:
      'A practical guide to reference requests that arrive in WhatsApp, LinkedIn or Telegram: who to ask, what to send, how to ask permission first, and how to keep the list ready.',
    dek: 'Every dealmaker has people who would vouch for them. The trouble is that those people are spread across five apps and two years of messages. Here is how to keep the answer ready.',
    published: '2026-11-06',
    readMinutes: 6,
    illustrative: false,
    sections: [
      {
        heading: 'Why the request matters',
        blocks: [
          'A reference request usually comes at a good moment. A buyer, a seller or an investor has decided you might be the right person, and they want one more reason to believe it. “Can you put me in touch with a couple of people you have worked with?” is a sign the deal is moving.',
          'It is also a test of how organized you are. A same-day answer with two relevant names says you run a tidy desk. A three-day silence, followed by a name that does not fit, says the opposite, even if your track record is strong.',
          'The problem is rarely a lack of references. It is that the seller who loved working with you is in a LinkedIn thread from last spring, the investor who would vouch for you is on Signal, and the co-broker you closed with is somewhere in a Telegram group.',
        ],
      },
      {
        heading: 'Step 1: pick the right two',
        blocks: [
          'Two good references beat five loose ones. Choose people whose situation looks like the person asking.',
          {
            type: 'list',
            items: [
              '**Match the side of the table.** A seller wants to hear from another seller you represented. A buyer wants to hear from a buyer, or from a seller who can speak to how you ran the process.',
              '**Match the size and type of deal, roughly.** A founder selling a small services company wants someone who sold something similar, not a fund manager.',
              '**Prefer recent.** A reference from the last two years can speak to how you work now.',
              '**Prefer people who will answer.** A warm reference who replies within a day is worth more than an impressive one who takes a week.',
            ],
          },
        ],
      },
      {
        heading: 'Step 2: ask them first',
        blocks: [
          'Never send a name without asking. A reference who gets a surprise message is a weaker reference, and you have spent some of their goodwill without telling them.',
          'Ask in the app you already use with that person. Keep it short: who is asking, what kind of deal it is, and what they might ask about. For example: “A seller I am talking to wants to hear from someone I have represented. Would you be open to a short call this week? He will probably ask how the buyer process went and how often I kept you updated.”',
          'Give them an easy way to say no. Some people are busy, and a quick no is better than a reluctant yes.',
        ],
      },
      {
        heading: 'Step 3: send the names the same day',
        blocks: [
          'Once a reference says yes, reply to the person who asked, in the app they used to ask. Send each name with one line of context and the way they prefer to be reached.',
          {
            type: 'list',
            items: [
              '**Who they are.** Name, and the deal you worked on together, described the way they would describe it.',
              '**Why they are relevant.** One line. “He sold a similar business last year and I represented him.”',
              '**How to reach them.** The channel they agreed to, not just any number you have.',
            ],
          },
          'If one reference needs a few days, send the first name now and say the second is coming. Momentum matters more than a complete list.',
        ],
      },
      {
        heading: 'Step 4: close the loop with the reference',
        blocks: [
          'After the call happens, thank the reference in the same thread you asked them in. If the deal moves forward, tell them. People who vouch for you like to know it helped, and they are more likely to say yes again.',
          'Keep a short note of who you have used as a reference and when. Asking the same person every month wears them out. Rotating between a few people keeps everyone willing.',
        ],
      },
      {
        heading: 'Mistakes that weaken a good reference',
        blocks: [
          {
            type: 'list',
            items: [
              '**Forwarding a number without asking.** It saves you a minute and costs the reference their goodwill.',
              '**Sending a group chat instead of a name.** “Ask anyone in this group” reads as if nobody in particular will vouch for you.',
              '**Scripting the reference.** Tell them what the person may ask about, but let them answer in their own words. Rehearsed praise sounds rehearsed.',
              '**Picking only the biggest name.** A well-known investor who barely remembers the deal helps less than a seller who can describe how you handled a hard week.',
              '**Going quiet afterwards.** If you never follow up, you will not know whether the call happened, and the person who asked may assume it did not go well.',
            ],
          },
          'Each of these is easy to avoid once the request has a routine. The routine is the four steps above, done in the same day.',
        ],
      },
      {
        heading: 'Keep the list ready before anyone asks',
        blocks: [
          'The scramble happens because references live wherever the original deal lived. The fix is to save the people who could vouch for you while the deal is still fresh.',
          {
            type: 'list',
            items: [
              '**At closing, note who was happy.** A seller who thanked you warmly, a buyer who said the process was smooth. Write their name and the deal down that week.',
              '**Keep the source.** A link to the message where they said it is useful. It reminds you of the context before you ask them for a favor.',
              '**Note their preferred channel.** If they only answer on WhatsApp, write that down.',
              '**Review the list twice a year.** People change jobs and numbers. A quick check keeps the list usable.',
            ],
          },
          'In Merger, the messaging apps you connect sit in one inbox, and introductions become Rolodex contacts linked to the message they came from. That makes the list easier to keep, because the person and the conversation stay together. The decision about who to ask, and what to say, stays with you. For the habit behind it, see [turn introductions into contact records](/playbooks/turn-introductions-into-contact-records).',
        ],
      },
      {
        heading: 'A short checklist',
        blocks: [
          {
            type: 'list',
            items: [
              'Pick two people who match the side of the table and the type of deal.',
              'Ask each one first, in the app you already use with them.',
              'Send the names the same day, with one line of context each.',
              'Thank the reference afterwards and tell them how it went.',
              'Save happy counterparties at closing, so the next request is easy.',
            ],
          },
          WORTH_KNOWING,
        ],
      },
    ],
  },
];
