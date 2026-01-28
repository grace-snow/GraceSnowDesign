/**
 * Generates a blockquote inside a figure element with optional attribution in a figcaption.
 *
 * @param {string} content - The quote content (can include multiple paragraphs).
 * @param {string} [attribution=''] - Optional attribution/source for the quote.
 * @param {string} [className=''] - Optional CSS class for the figure element.
 * @returns {string} The HTML for the blockquote figure.
 *
 * @example
 * // In a Nunjucks template - single paragraph:
 * {% blockquote %}
 * This is a simple quote.
 * {% endblockquote %}
 *
 * // With attribution:
 * {% blockquote "Author Name" %}
 * This is a quote with attribution.
 * {% endblockquote %}
 *
 * // With attribution and custom class:
 * {% blockquote "Author Name", "custom-class" %}
 * This is a quote with a custom class.
 * {% endblockquote %}
 *
 * // Multiple paragraphs (separate with blank lines):
 * {% blockquote "Author Name" %}
 * First paragraph of the quote.
 *
 * Second paragraph of the quote.
 * {% endblockquote %}
 */

/**
 * Paired blockquote shortcode for single or multi-paragraph quotes
 * Usage: {% blockquote "Attribution" %}content{% endblockquote %}
 */
export const quotePairedShortcode = function (content, attribution = '', className = '') {
  const figureClass = className ? ` class="${className}"` : '';
  const figcaption = attribution ? `\n    <figcaption><p>—${attribution}</p></figcaption>` : '';

  // Convert line breaks to paragraphs if content doesn't already have HTML tags
  let processedContent = content.trim();
  if (!processedContent.includes('<p>') && !processedContent.includes('<div>')) {
    // Split by double line breaks to create paragraphs
    processedContent = processedContent
      .split(/\n\s*\n/)
      .map(para => `<p>${para.trim()}</p>`)
      .join('\n      ');
  }

  return `<figure${figureClass}>
    <blockquote>
      ${processedContent}
    </blockquote>${figcaption}
  </figure>`;
};
