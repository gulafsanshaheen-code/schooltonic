/**
 * Unsplash photo ids (free Unsplash License, https://unsplash.com/license).
 * Each was checked for third-party logos before use. Keep alt text with
 * the id so swapping a photo never leaves a stale description behind.
 */
export type Photo = { id: string; alt: string };

const p = (id: string, alt: string): Photo => ({ id, alt });

export const photos = {
  hero: p('photo-1594608661623-aa0bd3a69d98', 'Young students with colourful backpacks walking into school together'),

  hallway: p('photo-1795233644805-cce472b41a3f', 'A student and an adult walking down a school hallway lined with lockers'),
  colleagues: p('photo-1527689368864-3a821dbccc34', 'Two colleagues talking while looking at a laptop'),
  laptopWork: p('photo-1787647561633-dcbbad61f227', 'A smiling woman typing on a laptop in a busy office'),
  homeTablet: p('photo-1714646792960-3c700930799b', 'A parent and child on a sofa looking at a tablet together'),
  homework: p('photo-1629360021730-3d258452c425', 'Two parents helping a child with schoolwork on a laptop'),
  crossing: p('photo-1761266158207-26a70892763d', 'Three children with backpacks crossing the street on the way to school'),

  avatarMan: p('photo-1568602471122-7832951cc4c5', 'Smiling man with glasses'),
  avatarWoman: p('photo-1525786210598-d527194d3e9a', 'Woman with glasses'),
  avatarAdmin: p('photo-1573496527892-904f897eb744', 'Smiling school administrator'),

  quote1: p('photo-1666866834805-8cc91d4774ac', 'Portrait of a district superintendent'),
  quote2: p('photo-1590650213165-c1fef80648c4', 'Portrait of a communications director in a classroom'),
  quote3: p('photo-1560250097-0b93528c311a', 'Portrait of a technology director'),
  quote4: p('photo-1543430720-fa600c67e423', 'Portrait of a school principal'),
  quote5: p('photo-1758685847747-597ce085906e', 'Portrait of a teacher in front of a chalkboard'),

  tabLeaders: p('photo-1713946598691-173f44f13dc9', 'Two district leaders reviewing plans on a laptop'),
  tabTeachers: p('photo-1577896851231-70ef18881754', 'A teacher at the front of a classroom of young students'),
  tabComms: p('photo-1664382953647-5c6c76dd63b9', 'A staff member showing a student something on a laptop'),
  tabTech: p('photo-1759143545924-beb85b33c0f1', 'A school office worker using a tablet at the front desk'),
  tabFamilies: p('photo-1752652016239-6c3840aeeb05', 'A mother and daughter taking a selfie together'),

  cta: p('photo-1752652012592-8f618322a63c', 'A mother and daughter reading a message on a phone at breakfast'),

  resWebinar: p('photo-1622131492283-7c209b52261a', 'Two colleagues reviewing information on a computer'),
  resCase: p('photo-1533222535026-754c501569dd', 'Children playing together outside'),
  resGuide: p('photo-1784737946375-f19fbc1c57f8', 'A long, colourful school corridor'),

  menuLatest: p('photo-1761208662734-fb46f1398551', 'A teacher working with children at their desks'),
  menuCompany: p('photo-1758691736975-9f7f643d178e', 'A team of colleagues standing together in an office'),
} satisfies Record<string, Photo>;
