# negative mountain: how to edit the website

**Website:** <https://negativemountain.github.io/>
**Editor:** <https://app.pagescms.org>

This page explains how to change the website yourselves: add shows, put up new songs, change the bio or the photos. You don't need to know any code, and you can't break the design by editing content.

---

## Contents

- [How it works in 30 seconds](#how-it-works-in-30-seconds)
- [Logging in](#logging-in)
- [Add a show](#add-a-show)
- [Add a new song or release](#add-a-new-song-or-release)
- [Change the bio, members, email or links](#change-the-bio-members-email-or-links)
- [Add or change photos](#add-or-change-photos)
- [Yellow striped text = placeholder](#yellow-striped-text--placeholder)
- [Impressum and Datenschutz (legal pages)](#impressum-and-datenschutz-legal-pages)
- [When something goes wrong](#when-something-goes-wrong)
- [Good to know](#good-to-know)

---

## How it works in 30 seconds

1. You open the editor (**Pages CMS**) in your browser.
2. You change something in a simple form and click **Save**.
3. **About 1–2 minutes later** the change is on the website. Reload the page to see it.

Every save is kept in a history, so **nothing is ever lost** and every change can be undone.

The music itself stays on **Bandcamp**. The website only shows a player for it.

---

## Logging in

1. Go to **<https://app.pagescms.org>**.
2. Sign in:
   - **Invited by email:** use the link in the invitation email. You don't need a GitHub account.
   - **Have a GitHub account:** click **Sign in with GitHub**.
3. Open the project **negativemountain.github.io**.

On the left you see the sections you can edit:

| Section | What's in it |
| --- | --- |
| **Band info** | Bio, members, booking email, social links, the big photo at the top |
| **Releases** | Your songs, EPs and albums with the Bandcamp player |
| **Shows** | Upcoming concerts |
| **Photos** | The photo grid |
| **Legal pages** | Impressum and Datenschutz |

---

## Add a show

1. Open **Shows**.
2. Click **Add** and fill in:
   - **Date**
   - **City**, e.g. `Berlin`
   - **Venue**, e.g. `Cassiopeia`
   - **With** (optional): other bands on the bill, e.g. `w/ Band X, Band Y`
   - **Ticket / info link** (optional): the full link, starting with `https://`
   - **Link text**, e.g. `Tickets` or `Info`
3. Click **Save**.

The order doesn't matter, because the website always sorts shows by date. **After a show has happened, delete it** (trash icon on the entry), otherwise it stays on the page.

If there are no shows at all, the website shows the text from *Band info → Text when there are no shows* instead.

---

## Add a new song or release

First put the song (or EP/album) on **Bandcamp** as usual. Then:

1. Open **Releases** and click **Add**.
2. Fill in:
   - **Title**
   - **Kind**: Single, EP or Album
   - **Release date**
   - **Length**, e.g. `6:51`
   - **Quote / short description** (optional): a line or two, like the text on your Bandcamp page
   - **Cover image**: upload the cover (see [photos](#add-or-change-photos) for tips)
   - **Cover description**: one sentence on what the cover shows (for blind visitors)
   - **Bandcamp type**: `track` for a single song, `album` for an EP or album
   - **Bandcamp ID**: see below
   - **Bandcamp link**: the address of the song's or album's Bandcamp page
3. Click **Save**.

The newest release automatically appears at the top, as the big "latest" one, so you don't need to sort anything.

### Finding the Bandcamp ID

1. Open the song or album on Bandcamp.
2. Click **Share / Embed → Embed this track** (or *Embed this album*).
3. Pick any player style. A box with code appears.
4. In that code, find `track=` (or `album=`) followed by a number, e.g. `track=1303791469`.
5. Copy **only the number** (`1303791469`) into the **Bandcamp ID** field.

To **remove** a release from the website, delete its entry in Releases. It stays on Bandcamp.

---

## Change the bio, members, email or links

Open **Band info**. The fields:

- **Tagline**: the short line under the band name at the top.
- **Bio – first sentence** and **Bio**: the about section. Leave an empty line between paragraphs.
- **Members**: one entry per person, with name and instrument.
- **Contact / booking email**: shown in the contact section.
- **Social links**: one entry per link, with a name (e.g. `Instagram`) and the full link. Keep the entry named exactly **Bandcamp**, because the "All music on Bandcamp" link under the releases uses it.
- **Big top image**: the large photo at the top of the page. Use a wide, sharp photo.
- **Description for search engines**: one or two sentences that Google and chat apps show with a link to the site.

---

## Add or change photos

1. Open **Photos**.
2. Click **Add**, upload the picture in the **Photo** field, and write a one-sentence **description** of what's in it (for blind visitors).
3. Choose a **Size in the grid**: `normal` (one square tile), `tall` (two tiles high, good for portrait photos) or `wide` (two tiles wide, good for landscape photos).
4. Click **Save**.

Tips for all pictures (photos and covers):

- Use **JPG** files, ideally **under 2 MB** and about **2000 pixels wide** at most. Phone photos are often bigger, so shrink them first, for example with a free tool like <https://squoosh.app>.
- Only upload photos you're allowed to use, and credit the photographer under *Band info → Photo credit*.
- Photos of other people (e.g. the audience): only if they're OK with it.

---

## Yellow striped text = placeholder

Text that starts with a square bracket, like `[Member name]` or `[booking@example.com]`, is a **placeholder**: text we didn't know yet. On the website it shows **yellow and striped** so it's easy to spot. The yellow **"Draft"** bar at the top means the site isn't finished yet.

To fix one: find the field in the editor and replace the whole text, including the brackets, with the real text.

**Still to fill in:**

- [ ] Bio (Band info → Bio)
- [ ] Member names and instruments (Band info → Members)
- [ ] Booking email (Band info → Contact / booking email)
- [ ] Photo credit (Band info → Photo credit)
- [ ] Shows: replace the two example shows with real ones, or delete them
- [ ] Photos: replace or delete the two empty photo tiles

When everything is filled in, tell the technical helper. They'll switch off the "Draft" bar, and from then on Google can find the site.

---

## Impressum and Datenschutz (legal pages)

German law requires every band website to have an **Impressum** (who runs the site) and a **Datenschutzerklärung** (privacy policy). Both are linked at the bottom of every page.

- **For now** they name our webmaster, who has agreed to cover this temporarily.
- **When you have your own details** (a name and a postal address where letters reach you, plus an email): replace the webmaster's details in *Legal pages → Impressum* and in section 1 of *Legal pages → Datenschutz*. If you don't want to publish a home address, there are paid Impressum address services for a few euros a month. A P.O. box is not enough.
- **Don't change the rest of the legal text** without asking. If you add new things to the site (a newsletter, a shop, a video embed, analytics), tell the technical helper first, because the Datenschutz text may need an update.

---

## When something goes wrong

- **The change doesn't show up:** wait 2 minutes and reload. On a phone, close and reopen the tab.
- **Something looks broken after a save:** don't worry, every save can be undone. Tell the technical helper which section you changed, and they can roll it back in a minute.
- **Can't log in / lost the invitation:** ask the technical helper to invite you again.

---

## Good to know

- **Nothing is installed anywhere.** The website is hosted for free by GitHub Pages and is just plain files, so there are no updates to install and nothing to get hacked.
- **No cookies, no tracking**, so no cookie banner is needed. The Bandcamp player only loads when a visitor presses *Play*.
- **Who owns it:** the site belongs to the GitHub organization **negativemountain**, not to any one person. Once you have GitHub accounts, you can become owners and take it over completely.
- Technical details for the helper are in [TECHNICAL.md](TECHNICAL.md).
