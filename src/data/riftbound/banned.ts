// banned.ts: Riftbound's official Standard (Constructed) ban list, copied from Riot's rules hub.
// The card data from RiftHunt also has a "banned" flag, but it can lag behind Riot, so this list wins.
// When Riot announces new bans, update the names, `updated` and `sources`. Names match the cards' base names.
export const RB_BANNED = {
  updated: '2026-11-23',
  cards: [
    'Called Shot', 'Ekko, Recurrent', 'Draven, Vanquisher', 'Fight or Flight', 'Scrapheap', 'Stealthy Pursuer',
    'Stacked Deck', 'Riven, Broken Blade', "Zhonya's Hourglass", 'Stellacorn Herder', 'Nocturne, Horrifying',
    'Rhasa the Sunderer', 'Brynhir Thundersong', 'Dazzling Aurora', 'Baited Hook',
  ],
  battlefields: [
    "The Arena's Greatest", "Aspirant's Climb", 'The Dreaming Tree', 'Obelisk of Power', "Reaver's Row", 'Star Spring',
    "Emperor's Dais",
  ],
  sources: [
    { label: 'Riftbound rules hub: Constructed format legality', url: 'https://playriftbound.com/en-us/rules-hub/' },
    { label: 'Radiance Ban List Updates (effective November 23, 2026)', url: 'https://playriftbound.com/en-us/news/announcements/radiance-ban-list-updates-effective-november-23-2026' },
  ],
};
