/**
 * Production-safe companion to reorder-tools.js: sort items by a saved order.
 * This is the piece that makes a pasted order permanent, so unlike the panel it
 * is meant to ship. Pure, no DOM, no dependencies.
 *
 *   sortByOrder(projects, projectOrder, (p) => p.id)
 *
 * - Items whose id is in `order` come first, in that order.
 * - Items `order` doesn't mention keep their incoming relative order after them,
 *   so sort by your default (date, name) first and new items land where expected.
 * - Ids in `order` that match nothing are ignored.
 * Returns a new array; the input is not modified.
 */
export function sortByOrder(items, order = [], getId = (item) => item.id) {
  const rank = new Map(order.map((id, i) => [String(id), i]));
  const position = (item) => {
    const r = rank.get(String(getId(item)));
    return r === undefined ? Infinity : r;
  };
  // Array.prototype.sort is stable, so unlisted items keep their incoming order.
  return items.slice().sort((a, b) => {
    const pa = position(a);
    const pb = position(b);
    if (pa === pb) return 0;
    return pa < pb ? -1 : 1;
  });
}
