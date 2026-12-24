/** Which /waitlist list an unavailable Tour Pure product belongs to, if any. */
export function waitlistModel(id: string): 'men' | 'women' | 'jr' | null {
  if (id === 'tour-pure-men') return 'men';
  if (id === 'tour-pure-women' || id === 'tour-pure-pro-path-bundle-women') return 'women';
  if (id === 'tour-pure-jr' || id === 'tour-pure-pro-path-bundle-jr') return 'jr';
  return null;
}
