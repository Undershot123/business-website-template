// Project-specific config for the portable reorder dev-tool (see reorder-tools.js).
// To reuse the tool in another project, copy reorder-tools.js and swap this file.

export const reorderConfig = {
  storageKey: 'dev-reorder', // localStorage key for the preview order

  // Which bottom corner the "⇅ Order" button sits in. The theme tool uses the right.
  side: 'left',

  // One entry per reorderable list. A list is skipped on pages where its
  // container isn't found, so one config serves the whole site.
  lists: [
    {
      name: 'Services',
      container: '.svc-grid',
      item: ':scope > li',
      id: 'data-reorder-id',
      label: (el) => el.querySelector('h2')?.textContent ?? '',
      // Paste the result over src/config/service-order.js to make it permanent.
      format: (ids) => `export const serviceOrder = ${JSON.stringify(ids, null, 2)};\n`,
    },
  ],
};
