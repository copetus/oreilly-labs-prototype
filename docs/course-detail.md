# Course detail metadata

`src/course-detail-data.js` holds the metadata for the course detail template. The current catalog has one implemented video course detail page, Deep Learning with TensorFlow, Keras, and PyTorch.

Difficulty (Intermediate) and the short Jon Krohn biography are based on the [publisher’s course page](https://www.oreilly.com/library/view/deep-learning-with/9780136617617/). The 24,680 learner count is illustrative prototype data, not a verified enrollment total or live analytics. Replace it with audience data before release.

The facts reuse the audiobook detail layout beside Duration. About the author follows the description, using the existing 24px Outfit heading, 14px Inter body, spacing tokens, and 630px maximum content column.

Related recommendations are curated in `relatedContentIds` and rendered with the existing catalog cards. The TensorFlow lab and Python sandbox support this course’s neural-network and Python topics. The current course is excluded; links and playlist actions retain the standard card behavior.
