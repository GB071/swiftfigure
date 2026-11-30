/**
 * Content pack: SEO tools.
 */

const related = {
  mtitle: { href: '../seo/meta-title.html', icon: '📐', title: 'Meta Title', color: 'purple' },
  mdesc:  { href: '../seo/meta-description.html', icon: '📋', title: 'Meta Description', color: '' },
  serp:   { href: '../seo/serp-preview.html', icon: '🔍', title: 'SERP Preview', color: 'blue' },
  kd:     { href: '../seo/keyword-density.html', icon: '📊', title: 'Keyword Density', color: 'orange' },
  utm:    { href: '../seo/utm-builder.html', icon: '🔗', title: 'UTM Builder', color: 'pink' },
  hash:   { href: '../seo/hashtag-generator.html', icon: '#️⃣', title: 'Hashtag Generator', color: 'purple' },
  meta:   { href: '../developer/meta-tag-generator.html', icon: '🏷️', title: 'Meta Tags', color: '' },
  slug:   { href: '../text/slug-generator.html', icon: '🔗', title: 'Slug Generator', color: 'blue' },
  word:   { href: '../text/word-counter.html', icon: '🔤', title: 'Word Counter', color: '' },
  char:   { href: '../text/character-counter.html', icon: '🔡', title: 'Character Counter', color: 'blue' },
  sent:   { href: '../text/sentence-counter.html', icon: '📝', title: 'Sentence Counter', color: 'purple' },
  urls:   { href: '../text/extract-urls.html', icon: '🌐', title: 'Extract URLs', color: 'blue' },
};
const R = (...k) => k.map((x) => related[x]);

const LOCAL = '<strong>Everything runs in your browser.</strong> Your content is analysed entirely on your own device - nothing is uploaded, logged or stored.';

module.exports = {
  categoryId: 'seo',
  categoryName: 'SEO Tools',
  appCategory: 'BusinessApplication',

  pages: [

    /* ================================================== META TITLE ======= */
    {
      file: 'seo/meta-title.html',
      name: 'Meta Title Checker',
      title: 'Meta Title Checker - Pixel Width &amp; Length | CalcHub',
      ogTitle: 'Meta Title Checker - Pixel Width &amp; Length',
      description: 'Free meta title length checker measuring pixel width, not just characters. See whether your title will be truncated in Google search results.',
      keywords: 'meta title checker, title tag length, SEO title length, pixel width title, title tag checker, google title truncation',
      features: 'Pixel width measurement, character count, live truncation preview',
      howto: [
        { name: 'Type your title', text: 'Enter the page title you want to check.' },
        { name: 'Watch the width', text: 'Pixel width and character count update as you type.' },
        { name: 'Adjust to fit', text: 'Keep it under the truncation threshold so nothing is cut off.' },
      ],
      body: [
        { h2: 'Why Google measures pixels, not characters', id: 'what' },
        { lead: 'Search result titles are truncated by width, not by character count. Google renders your title in a specific font at a specific size and cuts it when it exceeds the available space - currently around 580 pixels on desktop.' },
        { p: 'This matters because characters are not equal in width. A capital W is roughly four times as wide as a lowercase i. A title of 60 narrow characters may fit comfortably while a title of 50 wide ones gets cut. Character counting is a rough proxy; pixel measurement is what actually decides.' },

        { takeaways: [
          'Truncation happens at roughly 580 pixels on desktop, not at a fixed character count.',
          'That corresponds to roughly 50-60 characters for typical English text.',
          'Put your most important words first, in case the title is cut.',
          'Google rewrites titles it considers unhelpful, regardless of length.',
          'Every page needs a distinct title - duplicates waste the snippet entirely.',
        ] },

        { h2: 'How character width varies', id: 'width' },
        { table: {
          head: ['Characters', 'Count', 'Approximate pixel width'],
          num: [1, 2],
          rows: [
            ['iiiiiiiiii', '10', '~40 px'],
            ['nnnnnnnnnn', '10', '~90 px'],
            ['MMMMMMMMMM', '10', '~150 px'],
            ['WWWWWWWWWW', '10', '~160 px'],
          ],
          note: 'Four titles, all exactly 10 characters, spanning a four-fold difference in width. This is why a character-count limit can only ever be an approximation.',
        } },

        { h2: 'Writing a title that works', id: 'writing' },
        { ol: [
          '<strong>Lead with the primary keyword.</strong> If the title is truncated, the end is what disappears.',
          '<strong>Make it unique across the site.</strong> Duplicate titles give search engines nothing to distinguish your pages by.',
          '<strong>Write for a person choosing between ten results,</strong> not for an algorithm.',
          '<strong>Keep the brand suffix short,</strong> or drop it on pages where the space is better used.',
          '<strong>Match the search intent.</strong> A title promising something the page does not deliver produces a click and an immediate bounce.',
          '<strong>Avoid keyword stuffing.</strong> It reads badly and tends to trigger a rewrite.',
        ] },
        { callout: '<strong>Google rewrites titles more often than most people realise.</strong> Studies have found it changes the displayed title for a substantial share of results, typically when the title is stuffed with keywords, identical across many pages, or a poor match for the query. A clear, specific, human title is the most reliable way to have your own version shown.' },

        { h2: 'Title patterns that work', id: 'patterns' },
        { table: {
          head: ['Pattern', 'Example', 'Suits'],
          rows: [
            ['Primary keyword - modifier | Brand', 'SIP Calculator - SIP &amp; Lumpsum Returns | CalcHub', 'Tools and product pages'],
            ['How to [outcome]', 'How to Calculate Compound Interest', 'Guides and tutorials'],
            ['[Number] [things] for [audience]', '12 Budget Templates for Freelancers', 'List articles'],
            ['[Thing] vs [Thing]: Which to Choose', 'SIP vs Lumpsum: Which to Choose', 'Comparison pages'],
            ['[Keyword] [Year]', 'Income Tax Slabs 2026', 'Time-sensitive content'],
          ],
          note: 'Separators are interchangeable. A pipe and a hyphen both work; pick one and use it consistently across the site.',
        } },

        { h2: 'Desktop and mobile differ', id: 'devices' },
        { table: {
          head: ['Device', 'Approximate width available', 'Roughly how many characters'],
          num: [1, 2],
          rows: [
            ['Desktop', '~580 px', '50-60'],
            ['Mobile', '~920 px over two lines', '~55-70'],
          ],
          note: 'Mobile often shows more because the title wraps to a second line. Designing for the desktop limit is the safe approach, since it is the tighter constraint.',
        } },

        { h2: 'Title tag versus H1', id: 'h1' },
        { p: 'These are different things and serve different readers, though they often say similar things.' },
        { ul: [
          '<strong>The title tag</strong> lives in the head, appears in search results and the browser tab, and is written for someone deciding whether to click.',
          '<strong>The H1</strong> appears on the page itself and is written for someone who has already arrived.',
          '<strong>They can differ,</strong> and frequently should - the title may need a brand suffix and keyword that the on-page heading does not.',
          '<strong>Use exactly one H1 per page,</strong> describing what the page is about.',
        ] },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'How long should a meta title be?', a: 'Under about 580 pixels, which is roughly 50 to 60 characters of typical English text. Because Google truncates by width rather than character count, a title of wide characters can be cut sooner than a longer title of narrow ones.' },
        { q: 'Why is pixel width used instead of character count?', a: 'Because characters have different widths. A capital W is around four times as wide as a lowercase i, so two titles of identical length can occupy very different amounts of space. Google renders the text and cuts it when it exceeds the available width.' },
        { q: 'What happens if my title is too long?', a: 'It is truncated with an ellipsis, so the end is lost. This is why the most important words should come first. Very long titles are also more likely to be rewritten by Google entirely.' },
        { q: 'Why does Google show a different title than mine?', a: 'Google rewrites titles it judges unhelpful for the query - typically ones that are keyword-stuffed, duplicated across many pages, or a poor match for what the searcher asked. A clear, specific, human-readable title is the most reliable way to have yours shown.' },
        { q: 'Should my title tag match my H1?', a: 'They can differ, and often should. The title is written for someone deciding whether to click in a results page and may need a brand suffix. The H1 is for someone already on the page. Keeping them thematically aligned is sensible; making them identical is not required.' },
        { q: 'Should I include my brand name in the title?', a: 'On most pages yes, as a short suffix, because it builds recognition and trust in the results page. On pages where the space is genuinely needed for descriptive words, dropping it is a reasonable trade.' },
        { q: 'Do titles differ between mobile and desktop?', a: 'Mobile often displays more, because the title wraps to a second line rather than being cut at one. Designing for the desktop limit of around 580 pixels is safest, since it is the tighter of the two constraints.' },
        { q: 'Does the title tag affect rankings?', a: 'Yes, it is one of the stronger on-page signals, though far less influential than content quality and links. Its larger practical effect is on click-through rate - it is the headline that decides whether your result gets chosen over the nine others on the page.' },
      ],
      related: R('mdesc', 'serp', 'meta', 'slug', 'kd', 'char', 'word', 'utm'),
    },

    /* ================================================== META DESC ======== */
    {
      file: 'seo/meta-description.html',
      name: 'Meta Description Checker',
      title: 'Meta Description Checker - Length &amp; Truncation | CalcHub',
      ogTitle: 'Meta Description Checker - Length &amp; Truncation',
      description: 'Free meta description length checker. See whether your description will be truncated in Google results, with guidance on writing better snippets.',
      keywords: 'meta description checker, meta description length, SEO description, snippet length, description truncation',
      features: 'Character count, pixel width, live truncation preview',
      howto: [
        { name: 'Type your description', text: 'Enter the meta description you want to check.' },
        { name: 'Watch the length', text: 'Character count and pixel width update live.' },
        { name: 'Trim to fit', text: 'Keep it within the safe range so nothing is cut off.' },
      ],
      body: [
        { h2: 'What a meta description does', id: 'what' },
        { lead: 'The meta description is the short passage of text beneath your title in search results. It is not a ranking factor - Google has been explicit about that for years - but it is the only piece of sales copy you control on a page full of competing results.' },
        { p: 'Treat it as an advertisement for the page rather than a summary of it. The job is to convince someone that your result answers their question better than the nine others on screen.' },

        { takeaways: [
          'Aim for 150-160 characters; beyond that it is truncated.',
          'It is not a ranking factor, but it strongly affects click-through rate.',
          'Google rewrites descriptions for roughly two-thirds of results.',
          'A rewritten description is not a failure - it is often better matched to the query.',
          'Every page needs a distinct description; duplicates waste the space entirely.',
        ] },

        { h2: 'Length guidance', id: 'length' },
        { table: {
          head: ['Length', 'Outcome'],
          rows: [
            ['Under 70 characters', 'Safe but wastes available space'],
            ['70-120 characters', 'Fine; may look thin next to competitors'],
            ['120-155 characters', 'The sweet spot'],
            ['155-160 characters', 'Usually fits; occasionally trimmed'],
            ['Over 160 characters', 'Truncated with an ellipsis'],
          ],
          note: 'As with titles, truncation is actually by pixel width - around 920 pixels on desktop - so wide characters reduce the effective character allowance.',
        } },

        { h2: 'Writing one that earns the click', id: 'writing' },
        { ol: [
          '<strong>Answer the question the searcher asked</strong> in the first sentence.',
          '<strong>Include the primary keyword naturally.</strong> Google bolds terms matching the query, which draws the eye.',
          '<strong>Be specific.</strong> "Free SIP calculator with step-up and year-by-year growth" beats "Learn about SIP investments".',
          '<strong>Include a differentiator</strong> - free, no signup, updated for 2026, whatever is genuinely true.',
          '<strong>Front-load the important part</strong> in case it is trimmed.',
          '<strong>Write a distinct description for every page.</strong> Templated descriptions across hundreds of pages are worse than none at all.',
        ] },
        { callout: '<strong>Matched query terms appear in bold.</strong> If someone searches "sip calculator with step up" and your description contains those words, they are emphasised in the snippet. This is a real and visible click-through advantage, and it is a good reason to include natural keyword phrasing rather than avoiding it.' },

        { h2: 'Why Google rewrites descriptions', id: 'rewriting' },
        { p: 'Research consistently finds Google generates its own description for the majority of results. It is not a penalty - it is Google choosing a passage from your page that better matches the specific query.' },
        { table: {
          head: ['Situation', 'Google\'s likely behaviour'],
          rows: [
            ['Description matches the query well', 'Uses yours'],
            ['Description is generic or templated', 'Extracts a better passage from the page'],
            ['No description provided', 'Always extracts from the page'],
            ['Description is keyword-stuffed', 'Rewrites it'],
            ['Long-tail query not covered by the description', 'Extracts the relevant passage'],
          ],
          note: 'The practical implication: writing good body content matters for snippets too, because that is what Google draws on when it rewrites.',
        } },

        { h2: 'Common mistakes', id: 'mistakes' },
        { ul: [
          '<strong>Duplicating the description across pages,</strong> which tells searchers nothing about which result to choose.',
          '<strong>Simply repeating the title,</strong> wasting the extra space entirely.',
          '<strong>Keyword stuffing,</strong> which reads badly and invites a rewrite.',
          '<strong>Writing a summary instead of a pitch.</strong> "This page discusses X" gives no reason to click.',
          '<strong>Leaving it empty</strong> and letting Google pick - sometimes fine, often it picks navigation text or a cookie notice.',
          '<strong>Including quotation marks,</strong> which can truncate the snippet at the quote in some cases.',
        ] },

        { h2: 'Should every page have one?', id: 'every-page' },
        { p: 'For pages that matter - anything you want people to find and click - yes, write one deliberately. For very large sites with thousands of similar pages, hand-writing each is impractical, and there are two reasonable approaches:' },
        { ul: [
          '<strong>Generate from page data</strong> using a template that includes genuinely distinguishing fields, not just the page name.',
          '<strong>Leave it blank</strong> and let Google extract a relevant passage, which it does well when the page content is good.',
        ] },
        { p: 'A templated description that is effectively identical across a thousand pages is the worst of the three options.' },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'How long should a meta description be?', a: 'Between 120 and 160 characters, with about 155 as a safe target. Beyond roughly 160 it is truncated with an ellipsis. Truncation is actually by pixel width, around 920 pixels on desktop, so wide characters reduce the effective allowance.' },
        { q: 'Does the meta description affect rankings?', a: 'No. Google has stated clearly that it is not a ranking factor. It affects click-through rate, which matters a great deal in practice - it is the only sales copy you control on a page of competing results.' },
        { q: 'Why does Google show a different description than mine?', a: 'Because it judged that a passage from your page better matched the specific query. Google rewrites descriptions for the majority of results, and it is not a penalty. Good body content therefore matters for snippets too.' },
        { q: 'Should I write a meta description for every page?', a: 'For every page you want people to find and click, yes. On very large sites, either generate them from genuinely distinguishing page data or leave them blank and let Google extract a passage. A near-identical templated description across a thousand pages is the worst option.' },
        { q: 'What happens if I leave the description empty?', a: 'Google extracts a passage from the page instead. This works well when the content is good and directly answers the query, and badly when it picks up navigation text, a cookie notice or boilerplate.' },
        { q: 'Should I include keywords in the description?', a: 'Yes, naturally phrased. Terms matching the query are shown in bold within the snippet, which visibly draws the eye and improves click-through. Stuffing keywords, however, reads poorly and makes a rewrite more likely.' },
        { q: 'Can meta descriptions be too short?', a: 'Not harmfully, but a very short description wastes available space and can look thin beside competitors using the full allowance. Anything under about 70 characters is leaving room on the table.' },
        { q: 'Do social platforms use the meta description?', a: 'Only as a fallback. Facebook, LinkedIn and most messaging apps use og:description when present, and fall back to the meta description when it is absent. Setting both, and letting them differ where useful, is the reliable approach.' },
      ],
      related: R('mtitle', 'serp', 'meta', 'char', 'kd', 'slug', 'word', 'utm'),
    },

    /* ================================================== SERP ============= */
    {
      file: 'seo/serp-preview.html',
      name: 'SERP Preview Tool',
      title: 'SERP Preview - See Your Google Result Before Publishing | CalcHub',
      ogTitle: 'SERP Preview - Google Result Preview',
      description: 'Free SERP preview tool. See exactly how your title, URL and description will appear in Google results on desktop and mobile before you publish.',
      keywords: 'SERP preview, google search preview, snippet preview, SERP simulator, search result preview',
      features: 'Desktop and mobile previews, live truncation, title URL and description',
      howto: [
        { name: 'Enter your title, URL and description', text: 'Fill in the three fields that make up a search snippet.' },
        { name: 'Switch between desktop and mobile', text: 'Each has different width and truncation behaviour.' },
        { name: 'Adjust until it reads well', text: 'Edit until nothing important is cut off.' },
      ],
      body: [
        { h2: 'Why preview a search result?', id: 'what' },
        { lead: 'Your search snippet is the advertisement for your page, and it is the only version of your content most people will ever see. Seeing it rendered before publishing catches truncation, awkward line breaks and weak copy that are invisible when you are editing fields in a CMS.' },

        { takeaways: [
          'A snippet has three parts: title, URL breadcrumb and description.',
          'Desktop and mobile truncate at different points.',
          'Google frequently rewrites both title and description - the preview shows your intended version.',
          'Rich results such as ratings and FAQs can substantially change how a result looks.',
          'Preview before publishing, not after discovering the problem in search.',
        ] },

        { h2: 'Anatomy of a search result', id: 'anatomy' },
        { table: {
          head: ['Element', 'Source', 'Desktop limit'],
          rows: [
            ['Favicon', 'Your site icon', '16 × 16 rendered'],
            ['Site name', 'Domain or structured data', 'Short'],
            ['Breadcrumb URL', 'URL path or breadcrumb structured data', 'Truncated if deep'],
            ['Title', 'Title tag, often rewritten', '~580 px'],
            ['Description', 'Meta description or an extracted passage', '~920 px'],
            ['Date', 'Publication date when detected', 'Prefixed to the description'],
            ['Sitelinks', 'Chosen by Google', 'Up to six on brand queries'],
          ],
        } },

        { h2: 'Desktop versus mobile', id: 'devices' },
        { table: {
          head: ['', 'Desktop', 'Mobile'],
          rows: [
            ['Title width', '~580 px, one line', 'Wraps to two lines'],
            ['Description', 'Around two lines', 'Around three lines'],
            ['URL display', 'Breadcrumb path', 'Domain plus a short path'],
            ['Effective title characters', '50-60', '55-70'],
            ['Effective description characters', '150-160', '~120 before the fold'],
          ],
          note: 'The majority of searches now happen on mobile, so if you have to optimise for one, optimise for mobile - while staying inside the desktop title limit, which is the tighter constraint.',
        } },

        { h2: 'Rich results change everything', id: 'rich-results' },
        { p: 'Structured data can add elements that make a result considerably more prominent than a plain blue link:' },
        { ul: [
          '<strong>FAQ rich results</strong> expand your listing with collapsible questions, taking far more vertical space.',
          '<strong>Review stars</strong> add a visual element that measurably improves click-through.',
          '<strong>Breadcrumbs</strong> replace a raw URL with a readable path.',
          '<strong>Sitelinks</strong> appear on brand and navigational queries.',
          '<strong>Product information</strong> - price, availability, rating - for e-commerce pages.',
          '<strong>How-to steps</strong> for instructional content.',
        ] },
        { callout: '<strong>Structured data is a request, not a guarantee.</strong> Adding FAQPage markup makes your page eligible for an FAQ rich result; it does not entitle you to one. Google decides per query, and it has substantially reduced the number of FAQ rich results shown since 2023. Add the markup because it is accurate and costs little, not because it guarantees a visual upgrade.' },

        { h2: 'A pre-publish checklist', id: 'checklist' },
        { ol: [
          '<strong>Is the title under 580 pixels</strong> and does it read well if cut?',
          '<strong>Is the description within 155 characters</strong> with the key point first?',
          '<strong>Does the URL read cleanly</strong> as a breadcrumb, without opaque IDs?',
          '<strong>Are title and description unique</strong> across your site?',
          '<strong>Does the snippet match search intent</strong> for the query you are targeting?',
          '<strong>Would you click it</strong> if it appeared third in a list of ten?',
        ] },
        { p: 'That last question is the most useful one. A snippet that is technically correct but gives no reason to choose it over a competitor is a wasted position.' },

        { h2: 'What the preview cannot show', id: 'limitations' },
        { ul: [
          '<strong>Whether Google will use your title and description at all</strong> - it frequently rewrites both.',
          '<strong>Query-specific bolding,</strong> which varies with what each person searched for.',
          '<strong>Your actual position,</strong> which depends on everything other than the snippet.',
          '<strong>Personalised and localised variations</strong> in the results page.',
          '<strong>Ads and other features</strong> above your result, which affect how far down you appear.',
        ] },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'What is a SERP preview?', a: 'A rendering of how your page will appear in a search engine results page, showing the title, URL breadcrumb and description as a searcher would see them, with realistic truncation applied.' },
        { q: 'Why does the preview differ from what I see in Google?', a: 'Because Google frequently rewrites titles and descriptions to better match the query, and it bolds terms specific to each search. The preview shows your intended snippet, which is the part you control.' },
        { q: 'How many characters show in a Google snippet?', a: 'Roughly 50 to 60 for the title and 150 to 160 for the description on desktop. Both limits are actually pixel widths - around 580 and 920 pixels - so wide characters reduce the effective character count.' },
        { q: 'Should I optimise for mobile or desktop?', a: 'Mobile, since that is where most searches now happen, while staying within the desktop title limit because it is the tighter constraint. Mobile shows more title text by wrapping to two lines but cuts the description sooner.' },
        { q: 'What are rich results?', a: 'Enhanced search listings generated from structured data - review stars, FAQ expanders, breadcrumbs, product prices, how-to steps. They make a result visually larger and typically improve click-through rate.' },
        { q: 'Does structured data guarantee a rich result?', a: 'No. It makes your page eligible, and Google decides per query whether to show one. It has significantly reduced FAQ rich results since 2023. Add accurate markup because it is inexpensive and correct, not because it guarantees a visual upgrade.' },
        { q: 'Can I control how my URL appears in results?', a: 'Partly. Google shows a breadcrumb path derived from your URL structure or from BreadcrumbList structured data. A clean, shallow, readable URL displays better than a deep path full of identifiers.' },
        { q: 'How often should I review my snippets?', a: 'Whenever click-through rate is lower than expected for a given position. A page ranking third but drawing few clicks usually has a snippet problem rather than a ranking problem, and rewriting the title and description is a fast, cheap experiment.' },
      ],
      related: R('mtitle', 'mdesc', 'meta', 'slug', 'kd', 'utm', 'word', 'char'),
    },

    /* ================================================== KEYWORD DENSITY == */
    {
      file: 'seo/keyword-density.html',
      name: 'Keyword Density Checker',
      title: 'Keyword Density Checker - Words, 2-Grams &amp; 3-Grams | CalcHub',
      ogTitle: 'Keyword Density Checker',
      description: 'Free keyword density checker. Analyse the most frequent words and phrases in your content, with honest guidance on what density actually means.',
      keywords: 'keyword density checker, keyword frequency, content analysis, n-gram analysis, SEO content checker',
      features: 'Single word frequency, two and three word phrases, density percentages',
      howto: [
        { name: 'Paste your content', text: 'Drop in the article or page copy you want to analyse.' },
        { name: 'Review the frequencies', text: 'Top words, two-word and three-word phrases are listed with counts and percentages.' },
        { name: 'Read it as a diagnostic', text: 'Use it to spot repetition and gaps, not to hit a target number.' },
      ],
      body: [
        { h2: 'What keyword density measures', id: 'what' },
        { lead: 'Keyword density is the percentage of total words that a given term accounts for. If "SIP calculator" appears 12 times in a 1,200 word article, its density is 1%.' },
        { formula: 'Density % = (keyword occurrences ÷ total words) × 100' },
        { p: 'It is worth being direct about this: keyword density is not a ranking factor and has not been a useful optimisation target for well over a decade. Search engines moved to semantic understanding long ago and can recognise that a page about mortgages is about mortgages without counting how many times the word appears.' },

        { takeaways: [
          'Keyword density is not a ranking factor and has not been for many years.',
          'It remains a useful editorial diagnostic for spotting unintentional repetition.',
          'There is no correct percentage - anyone quoting one is repeating obsolete advice.',
          'Topical coverage matters far more than the frequency of any single term.',
          'Unnaturally high density reads badly and can look like manipulation.',
        ] },

        { h2: 'Why density stopped mattering', id: 'history' },
        { p: 'In the late 1990s search engines really did rank largely on term frequency, and stuffing a page with repetitions worked. Everything since has been engines getting better at ignoring that.' },
        { table: {
          head: ['Era', 'How relevance was judged'],
          rows: [
            ['1995-2000', 'Term frequency - density genuinely worked'],
            ['2000-2010', 'Links and anchor text dominate; stuffing penalised'],
            ['2011-2013', 'Content quality updates target thin, repetitive pages'],
            ['2013-2019', 'Semantic search - entities and meaning, not strings'],
            ['2019-present', 'Language models understand passages and intent directly'],
          ],
          note: 'A modern search engine understands that "home loan", "mortgage" and "housing finance" refer to the same concept. Counting occurrences of one exact string tells it very little.',
        } },

        { h2: 'What this tool is actually good for', id: 'uses' },
        { ul: [
          '<strong>Spotting unintentional repetition.</strong> Writers repeat crutch words without noticing; seeing them ranked is genuinely useful.',
          '<strong>Checking topical coverage.</strong> If an article about retirement planning never mentions inflation, the n-gram list makes that gap visible.',
          '<strong>Auditing inherited content</strong> for legacy keyword stuffing that now looks spammy.',
          '<strong>Comparing against competitors</strong> to see which concepts they cover that you do not.',
          '<strong>Finding phrases worth turning into headings,</strong> based on what the content actually emphasises.',
        ] },
        { callout: '<strong>A more useful question than "what is my density?"</strong> is "does this article discuss the things a reader would expect it to?". A page about SIP investing should naturally mention compounding, rupee-cost averaging, expected returns, tenure and risk - not because of keyword targets, but because an article that omits them is incomplete.' },

        { h2: 'N-grams: single words versus phrases', id: 'ngrams' },
        { table: {
          head: ['Type', 'Example', 'What it reveals'],
          rows: [
            ['1-gram', 'calculator', 'Individual term frequency; often dominated by stop words'],
            ['2-gram', 'sip calculator', 'Actual phrases people search for'],
            ['3-gram', 'monthly sip investment', 'Long-tail phrasing and topical specificity'],
          ],
          note: 'Two and three-word phrases are far more informative than single words, because they show how concepts are actually expressed rather than which common words appear most.',
        } },

        { h2: 'Keyword stuffing and its consequences', id: 'stuffing' },
        { callout: '<strong>Keyword stuffing is an explicit spam policy violation.</strong> Repeating terms unnaturally, adding blocks of unrelated keywords, or hiding text in the same colour as the background can all result in ranking suppression or manual action. The rule of thumb is simple: if reading it aloud makes you wince, it is too much.', warn: true },
        { ul: [
          'Repeating the exact phrase in every paragraph.',
          'Lists of city names or variations appended to otherwise normal content.',
          'Hidden text using CSS to make it invisible to readers.',
          'Stuffing alt attributes with keywords rather than describing the image.',
          'Awkward exact-match repetition where a pronoun or synonym would read naturally.',
        ] },

        { h2: 'What to optimise instead', id: 'better' },
        { ol: [
          '<strong>Cover the topic completely.</strong> Answer the obvious follow-up questions a reader will have.',
          '<strong>Match search intent.</strong> Informational queries want explanation; transactional queries want a tool or a product.',
          '<strong>Use natural language,</strong> including synonyms and related concepts, because that is how the content is understood.',
          '<strong>Structure with clear headings</strong> so both readers and engines can find the relevant passage.',
          '<strong>Earn links</strong> by being genuinely the best answer available.',
          '<strong>Keep it current.</strong> Updating an existing strong page usually beats publishing a new weak one.',
        ] },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'What is keyword density?', a: 'The percentage of total words that a given term accounts for. Twelve occurrences in a 1,200 word article is a density of one percent. It is calculated by dividing occurrences by total words and multiplying by 100.' },
        { q: 'What is the ideal keyword density?', a: 'There is no ideal figure, and anyone quoting one - commonly 1 to 3 percent - is repeating advice that stopped being accurate well over a decade ago. Search engines use semantic understanding rather than term counting.' },
        { q: 'Does keyword density affect rankings?', a: 'No. It has not been a meaningful ranking factor since search engines moved to semantic understanding. A modern engine recognises that "home loan" and "mortgage" mean the same thing, which makes counting one exact string largely pointless.' },
        { q: 'So why use a keyword density tool at all?', a: 'As an editorial diagnostic. It reveals unintentional repetition, shows whether an article covers the concepts a reader would expect, and helps audit inherited content for legacy keyword stuffing. Those are useful; hitting a percentage target is not.' },
        { q: 'What is keyword stuffing?', a: 'Repeating terms unnaturally to manipulate rankings - the same phrase in every paragraph, lists of unrelated keywords, or text hidden with CSS. It is an explicit spam policy violation and can result in ranking suppression or manual action.' },
        { q: 'What are n-grams?', a: 'Sequences of consecutive words. A 1-gram is a single word, a 2-gram a two-word phrase, a 3-gram a three-word phrase. Two and three-word phrases are more informative than single words, because they show how concepts are actually expressed.' },
        { q: 'How do I know if I am over-optimising?', a: 'Read the content aloud. If the repetition sounds awkward or you find yourself avoiding a natural pronoun in order to repeat a phrase, it is too much. Writing that reads well to a person is the standard worth aiming for.' },
        { q: 'What should I optimise instead of density?', a: 'Topical completeness, search intent match, clear structure with useful headings, and genuine quality that earns links. Covering the questions a reader actually has matters far more than the frequency of any single term.' },
      ],
      related: R('mdesc', 'mtitle', 'sent', 'word', 'serp', 'slug', 'char', 'hash'),
    },

    /* ================================================== UTM ============== */
    {
      file: 'seo/utm-builder.html',
      name: 'UTM Link Builder',
      title: 'UTM Builder - Campaign Tracking Links for Analytics | CalcHub',
      ogTitle: 'UTM Builder - Campaign Tracking Links',
      description: 'Free UTM link builder for Google Analytics campaign tracking. Build correctly encoded tagged URLs with consistent naming conventions.',
      keywords: 'UTM builder, UTM parameters, campaign URL builder, google analytics UTM, utm_source, tracking links',
      features: 'All five UTM parameters, correct encoding, naming convention guidance',
      howto: [
        { name: 'Enter your destination URL', text: 'The page you want people to land on.' },
        { name: 'Fill in the UTM parameters', text: 'Source, medium and campaign are the essential three.' },
        { name: 'Copy the tagged URL', text: 'Use it in the specific placement you are tracking.' },
      ],
      body: [
        { h2: 'What UTM parameters do', id: 'what' },
        { lead: 'UTM parameters are tags appended to a URL that tell your analytics platform where a visitor came from. Without them, traffic from an email newsletter, a paid social post and an organic social post can all end up lumped together - or worse, filed as "direct".' },
        { formula: 'https://example.com/page<br>&nbsp;&nbsp;?utm_source=newsletter<br>&nbsp;&nbsp;&amp;utm_medium=email<br>&nbsp;&nbsp;&amp;utm_campaign=spring_launch' },
        { p: 'They are read by the analytics tag on your page and used to attribute the session. The tags themselves do nothing to the destination page.' },

        { takeaways: [
          'Source, medium and campaign are the three essential parameters.',
          'Values are case-sensitive: Facebook and facebook become two separate sources.',
          'Use lowercase and underscores consistently, always.',
          'Never use UTM tags on internal links - they restart the session and destroy attribution.',
          'Document your conventions somewhere the whole team can see them.',
        ] },

        { h2: 'The five parameters', id: 'parameters' },
        { table: {
          head: ['Parameter', 'Required?', 'Answers', 'Example'],
          rows: [
            ['utm_source', 'Yes', 'Which site or platform?', 'newsletter, facebook, partner_blog'],
            ['utm_medium', 'Yes', 'What kind of channel?', 'email, cpc, social, referral'],
            ['utm_campaign', 'Yes', 'Which campaign?', 'spring_launch, black_friday_2026'],
            ['utm_content', 'Optional', 'Which specific creative or link?', 'header_cta, blue_button'],
            ['utm_term', 'Optional', 'Which paid keyword?', 'sip_calculator'],
          ],
          note: 'utm_content is particularly useful for A/B testing two links in the same email, since it lets you distinguish which one was clicked.',
        } },

        { h2: 'Naming conventions', id: 'conventions' },
        { p: 'This is where UTM tracking succeeds or fails, and the failure mode is always the same: inconsistency fragments your reports until they are useless.' },
        { table: {
          head: ['Rule', 'Good', 'Bad'],
          rows: [
            ['Always lowercase', 'facebook', 'Facebook, FaceBook'],
            ['Underscores, not spaces', 'spring_launch', 'spring launch, spring-launch'],
            ['Consistent medium values', 'email', 'e-mail, Email, newsletter'],
            ['Descriptive campaign names', 'q1_2026_webinar', 'campaign1, test'],
            ['No personal data', 'header_cta', 'user_12345'],
          ],
        } },
        { callout: '<strong>Case sensitivity is the single biggest UTM problem.</strong> Google Analytics treats "Facebook", "facebook" and "FaceBook" as three entirely separate sources. A campaign tagged inconsistently across a team appears as several unrelated rows in your report, splitting the numbers and quietly understating every one of them. Agree on all-lowercase before anyone builds a link.', warn: true },

        { h2: 'Standard medium values', id: 'mediums' },
        { table: {
          head: ['Medium', 'Use for'],
          rows: [
            ['email', 'Newsletters and email campaigns'],
            ['cpc', 'Paid search advertising'],
            ['social', 'Organic social posts'],
            ['paid_social', 'Paid social advertising'],
            ['referral', 'Links from partner sites'],
            ['affiliate', 'Affiliate programme links'],
            ['display', 'Banner and display advertising'],
            ['qr', 'QR codes in print or physical placements'],
          ],
          note: 'Sticking to a small fixed vocabulary for medium is what keeps channel reporting coherent. Source can vary freely; medium should not.',
        } },

        { h2: 'Never tag internal links', id: 'internal' },
        { callout: '<strong>Putting UTM parameters on links within your own site corrupts your analytics.</strong> The analytics tag treats a new campaign source as the start of a new session, so a visitor clicking an internal tagged link is recorded as a fresh session from that source. Their original acquisition channel is lost, sessions are inflated, and conversions are attributed to an internal link rather than to whatever actually brought them in.', warn: true },
        { p: 'For tracking internal navigation, use event tracking rather than campaign parameters. UTM tags are strictly for inbound traffic from outside your site.' },

        { h2: 'Practical notes', id: 'practice' },
        { ul: [
          '<strong>Tagged URLs are ugly.</strong> Use a link shortener for social bios and print, where the raw URL would be unwieldy.',
          '<strong>UTM parameters are visible</strong> to anyone who looks at the address bar, so never put anything sensitive in them.',
          '<strong>They can create duplicate URLs</strong> for search engines. Canonical tags on your pages handle this.',
          '<strong>Keep a shared spreadsheet</strong> of every tagged link your team creates.',
          '<strong>Test before sending.</strong> Click the link yourself and confirm the session appears correctly in real-time reporting.',
          '<strong>Beware of platform auto-tagging.</strong> Google Ads adds its own gclid parameter; adding UTM tags on top can conflict depending on your settings.',
        ] },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'What are UTM parameters?', a: 'Tags appended to a URL that tell your analytics platform where a visitor came from. The three essential ones are utm_source, utm_medium and utm_campaign, with utm_content and utm_term available for finer detail.' },
        { q: 'Which UTM parameters are required?', a: 'Source, medium and campaign in practice. Analytics platforms will record a link with only some of them, but incomplete tagging produces reports that are hard to interpret, so treat all three as mandatory.' },
        { q: 'Are UTM parameters case-sensitive?', a: 'Yes, and this causes more problems than anything else. Google Analytics treats Facebook, facebook and FaceBook as three separate sources, splitting one campaign across several report rows. Agree on all-lowercase before anyone builds a link.' },
        { q: 'Should I use UTM tags on internal links?', a: 'No, never. The analytics tag treats a new campaign source as a new session, so an internal tagged link starts a fresh session and discards the visitor\'s original acquisition channel. Use event tracking for internal navigation instead.' },
        { q: 'What is the difference between source and medium?', a: 'Source is the specific place the traffic came from - facebook, newsletter, a partner site. Medium is the type of channel - social, email, cpc, referral. Source varies freely; medium should stick to a small fixed vocabulary so channel reporting stays coherent.' },
        { q: 'Do UTM parameters affect SEO?', a: 'Only indirectly. They create additional URL variants that search engines may see as duplicates, which a canonical tag on your pages resolves. They have no direct ranking effect, and tagged links are normally shared rather than crawled.' },
        { q: 'Can I shorten a UTM-tagged URL?', a: 'Yes, and it is usually a good idea for social bios, print materials and anywhere the raw URL would look unwieldy. The parameters still work, because the shortener redirects to the full tagged URL.' },
        { q: 'What is utm_content for?', a: 'Distinguishing between multiple links pointing to the same destination from the same campaign. It is particularly useful for A/B testing - tagging a header link and a footer link differently shows which placement actually drove the clicks.' },
      ],
      related: R('serp', 'slug', 'urls', 'mtitle', 'mdesc', 'hash', 'meta', 'kd'),
    },

    /* ================================================== HASHTAG ========== */
    {
      file: 'seo/hashtag-generator.html',
      name: 'Hashtag Generator',
      title: 'Hashtag Generator - Turn Text Into Hashtags | CalcHub',
      ogTitle: 'Hashtag Generator - Turn Text Into Hashtags',
      description: 'Free hashtag generator. Extract keywords from any text and format them as hashtags, with platform-by-platform guidance on how many to use.',
      keywords: 'hashtag generator, hashtag creator, social media hashtags, instagram hashtags, hashtag tool',
      features: 'Keyword extraction, hashtag formatting, platform guidance',
      howto: [
        { name: 'Paste your text or topic', text: 'Enter a caption, article or list of keywords.' },
        { name: 'Generate hashtags', text: 'Keywords are extracted and formatted as hashtags.' },
        { name: 'Pick the relevant ones', text: 'Choose those that genuinely describe your content.' },
      ],
      body: [
        { h2: 'What hashtags do', id: 'what' },
        { lead: 'A hashtag turns a word into a clickable, searchable label. Its function is categorisation - telling a platform what your post is about so it can be surfaced to people interested in that topic.' },
        { p: 'How much hashtags actually help varies enormously by platform. On Instagram and TikTok they remain a genuine discovery mechanism. On Facebook and LinkedIn their effect is marginal. On X they are useful mainly for joining an existing conversation.' },

        { takeaways: [
          'Relevance beats volume - a few accurate tags outperform thirty generic ones.',
          'Optimal count varies by platform, from 1-2 on X to 8-15 on Instagram.',
          'Mix broad, niche and branded tags rather than using one tier only.',
          'Hashtags cannot contain spaces or punctuation.',
          'Capitalising each word improves screen reader pronunciation.',
        ] },

        { h2: 'Hashtag rules', id: 'rules' },
        { table: {
          head: ['Rule', 'Valid', 'Invalid'],
          rows: [
            ['No spaces', '#socialmedia', '#social media'],
            ['No punctuation', '#seotips', '#seo-tips, #seo.tips'],
            ['Cannot be only numbers', '#top10', '#2026 works but #10 alone may not'],
            ['Must start with #', '#marketing', 'marketing'],
            ['Case-insensitive for matching', '#SEO = #seo', '-'],
          ],
          note: 'Although matching ignores case, capitalising each word - #SocialMediaMarketing rather than #socialmediamarketing - is much easier to read and, importantly, lets screen readers pronounce it correctly.',
        } },
        { callout: '<strong>Camel case is an accessibility feature, not a style choice.</strong> Screen readers read #socialmediamarketing as an unintelligible string, but handle #SocialMediaMarketing correctly by detecting the word boundaries. It costs nothing and makes your posts usable by people using assistive technology.' },

        { h2: 'How many to use per platform', id: 'platforms' },
        { table: {
          head: ['Platform', 'Suggested count', 'Notes'],
          rows: [
            ['Instagram', '8-15', 'Up to 30 allowed; relevance matters more than volume'],
            ['TikTok', '3-6', 'Genuine discovery signal; keep them specific'],
            ['X / Twitter', '1-2', 'More reduces engagement; character space is scarce'],
            ['LinkedIn', '3-5', 'Modest effect; professional topic tags work best'],
            ['Facebook', '1-2', 'Very limited impact on reach'],
            ['YouTube', '3-5', 'The first three appear above the title'],
            ['Pinterest', '2-5', 'Keyword-rich descriptions matter more'],
          ],
          note: 'These are working conventions rather than platform rules, and they shift as algorithms change. Test against your own engagement data rather than treating them as fixed.',
        } },

        { h2: 'Mixing hashtag tiers', id: 'tiers' },
        { p: 'Using only huge hashtags means your post disappears within seconds. Using only tiny ones means almost nobody sees it. A mix works better.' },
        { table: {
          head: ['Tier', 'Post volume', 'Example', 'Why include it'],
          rows: [
            ['Broad', 'Millions of posts', '#marketing', 'Large audience, very short visibility'],
            ['Mid-range', 'Tens of thousands', '#contentmarketingtips', 'The sweet spot for most accounts'],
            ['Niche', 'Hundreds to thousands', '#saasmarketingtips', 'Small, highly engaged audience'],
            ['Branded', 'Yours alone', '#calchubtips', 'Builds a collection of your own content'],
            ['Community', 'Varies', '#buildinpublic', 'Joins an existing conversation'],
          ],
          note: 'A common approach is roughly 20% broad, 50% mid-range, 20% niche and 10% branded.',
        } },

        { h2: 'What actually goes wrong', id: 'mistakes' },
        { ul: [
          '<strong>Irrelevant tags</strong> to chase reach. Platforms detect the mismatch between tag and content and it can suppress the post.',
          '<strong>Banned or heavily moderated tags,</strong> which can shadow-limit an entire post. Some innocuous-looking tags are restricted.',
          '<strong>The same block of tags on every post,</strong> which looks automated and reduces effectiveness over time.',
          '<strong>Too many on the wrong platform.</strong> Thirty tags is normal on Instagram and looks desperate on LinkedIn.',
          '<strong>Overly long compounds</strong> nobody would ever search for.',
          '<strong>Not checking what a tag is already used for</strong> - brand hashtags have been hijacked more than once.',
        ] },
        { callout: '<strong>Always search a hashtag before you adopt it as a brand tag.</strong> Several well-known campaigns have launched on a hashtag that already carried an entirely different - sometimes unfortunate - meaning. Thirty seconds of checking avoids a problem that is very hard to undo once posts start accumulating.', warn: true },

        { h2: 'Getting more from hashtags', id: 'strategy' },
        { ol: [
          '<strong>Research what your audience actually follows,</strong> rather than guessing.',
          '<strong>Check what competitors and peers use</strong> on their best-performing posts.',
          '<strong>Vary the set per post</strong> so it matches the specific content.',
          '<strong>Create one branded hashtag</strong> and use it consistently to build a body of content.',
          '<strong>Track which tags correlate with reach</strong> in your platform analytics.',
          '<strong>Place them thoughtfully</strong> - in the caption or the first comment on Instagram; both work, so pick what looks better.',
        ] },
        { callout: LOCAL },
      ],
      faq: [
        { q: 'How many hashtags should I use?', a: 'It depends on the platform. Around 8 to 15 on Instagram, 3 to 6 on TikTok, 1 to 2 on X and Facebook, and 3 to 5 on LinkedIn and YouTube. Relevance matters considerably more than hitting a particular count.' },
        { q: 'Do hashtags still work?', a: 'On Instagram and TikTok they remain a genuine discovery mechanism. On Facebook and LinkedIn their effect is marginal, and on X they are most useful for joining an existing conversation rather than for reach.' },
        { q: 'Should I capitalise hashtags?', a: 'Yes, capitalise each word. Matching ignores case, but #SocialMediaMarketing is far easier to read than #socialmediamarketing and, more importantly, lets screen readers detect word boundaries and pronounce it correctly.' },
        { q: 'Can hashtags contain spaces or punctuation?', a: 'No. A hashtag ends at the first space or punctuation mark, so #social media becomes just #social. Numbers are allowed within a tag, but a tag consisting only of numbers may not work on all platforms.' },
        { q: 'Should I use popular or niche hashtags?', a: 'Both. Very popular tags give a large audience but your post disappears within seconds. Niche tags reach far fewer people but those people are genuinely interested. A mix weighted towards mid-range tags works best for most accounts.' },
        { q: 'Can using the wrong hashtags hurt my post?', a: 'Yes. Irrelevant tags used to chase reach are detected as a mismatch and can suppress distribution. Some hashtags are also restricted or moderated, and including one can limit an entire post\'s visibility.' },
        { q: 'Should hashtags go in the caption or the first comment?', a: 'Either works on Instagram - reach is comparable. The first comment keeps the caption visually cleaner, which some accounts prefer. On other platforms, put them in the post itself.' },
        { q: 'What is a branded hashtag?', a: 'A tag unique to your business or campaign, used consistently so all your content and any user posts collect in one searchable place. Always search the tag first to check it does not already carry an unrelated meaning.' },
      ],
      related: R('utm', 'kd', 'serp', 'mdesc', 'slug', 'word', 'char', 'mtitle'),
    },
  ],
};
