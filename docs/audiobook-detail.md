# Audiobook detail metadata

Difficulty and reader counts in `src/audiobook-detail-data.js` are illustrative design fixtures, not verified audience totals or a live analytics integration. Replace them with catalog and analytics data before release. The default title uses Intermediate and 12,840 readers; generated topic examples use Beginner and 1,840 readers. Topic authors are existing fictional prototype personas.

The default author biography is paraphrased from [Martin Kleppmann’s website](https://martin.kleppmann.com/). No biography source link or extra controls are added to the interface.

The new facts use the existing duration definition list and wrap naturally. The author section uses the shared 24px Outfit heading and 14px Inter body text within the existing 630px main column.

Related recommendations reuse `contentForTopic` and `topicContentCard`, following the breadcrumb topic (Data engineering by default). Two items are shown, excluding the current audiobook ID and prioritizing existing destinations. Topic sample cards retain their existing prototype behavior when no destination is implemented. The section shares the course detail’s two-column desktop and single-column mobile layout and playlist controls.
