/**
 * The menu, as data. Edit prices and items HERE - the Menu page renders this
 * as real HTML text (which Google can read, unlike a flattened image) and
 * also generates schema.org Menu structured data from the same object,
 * so the two can never drift apart.
 */

export interface Price {
    /** Size label; omit for single-price items. */
  label?: string;
    amount: number;
}

export interface MenuItem {
    name: string;
    description?: string;
    prices: Price[];
}

export interface MenuSection {
    name: string;
    note?: string;
    items: MenuItem[];
}

export const MENU: MenuSection[] = [
  {
        name: 'Espresso Drinks',
        items: [
          { name: 'Latte', prices: [{ label: 'Medium', amount: 5.0 }, { label: 'Large', amount: 5.5 }] },
          {
                    name: 'Specialty Latte',
                    description: 'Rotating seasonal house flavors. Check our socials or the specials board for what’s on now.',
                    prices: [{ label: 'Medium', amount: 6.0 }, { label: 'Large', amount: 6.5 }],
          },
          { name: 'Cappuccino', prices: [{ label: 'Small', amount: 4.75 }, { label: 'Medium', amount: 5.25 }] },
          { name: 'Macchiato', prices: [{ amount: 4.5 }] },
          { name: 'Americano', prices: [{ label: 'Medium', amount: 4.5 }, { label: 'Large', amount: 5.0 }] },
          {
                    name: 'Dirty Chai',
                    description: 'Spiced chai latte with a shot of espresso.',
                    prices: [{ label: 'Medium', amount: 5.0 }, { label: 'Large', amount: 5.5 }],
          },
          { name: 'Double Shot', prices: [{ amount: 2.5 }] },
          { name: 'Add One Shot', prices: [{ amount: 0.75 }] },
          { name: 'Add Two Shots', prices: [{ amount: 1.25 }] },
              ],
  },
  {
        name: 'Tea, Chai & Cocoa',
        note: 'See our full loose leaf tea list, with tasting notes, below.',
        items: [
          {
                    name: 'Premium Loose Leaf Tea',
                    description: 'Hand-steeped loose leaf: black, green, white, oolong, and herbal teas.',
                    prices: [{ label: 'Medium', amount: 5.5 }, { label: 'Large', amount: 6.0 }],
          },
          {
                    name: 'Matcha Latte',
                    description: 'Stone-ground green tea, whisked and served with steamed milk.',
                    prices: [{ label: 'Medium', amount: 5.25 }, { label: 'Large', amount: 5.5 }],
          },
          {
                    name: 'Chai',
                    description: 'Spiced chai latte.',
                    prices: [{ label: 'Medium', amount: 4.5 }, { label: 'Large', amount: 4.75 }],
          },
          {
                    name: 'Steamer',
                    description: 'Steamed milk with your choice of flavor.',
                    prices: [{ label: 'Medium', amount: 3.0 }, { label: 'Large', amount: 3.25 }],
          },
          { name: 'Hot Cocoa', prices: [{ label: 'Medium', amount: 4.0 }, { label: 'Large', amount: 4.25 }] },
              ],
  },
  {
        name: 'Coffee',
        items: [
          { name: 'Iced Coffee', prices: [{ label: 'Medium', amount: 3.75 }, { label: 'Large', amount: 4.0 }] },
          { name: 'Drip Coffee', prices: [{ label: 'Medium', amount: 3.75 }, { label: 'Large', amount: 4.0 }] },
          {
                    name: 'Red Eye',
                    description: 'Drip coffee with a shot of espresso.',
                    prices: [{ label: 'Medium', amount: 4.75 }, { label: 'Large', amount: 5.0 }],
          },
              ],
  },
  {
    name: 'Snacks & Bottled Drinks',
    items: [
      { name: 'Half Pound Gourmet Cookies', prices: [{ amount: 6.0 }] },
      { name: 'Bagel with Cream Cheese', prices: [{ amount: 6.5 }] },
      {
        name: 'Mylk Labs Oatmeal',
        description: 'Vegan and gluten-free.',
        prices: [{ amount: 5.0 }],
      },
      {
        name: 'Frog Juice Kombucha',
        description: 'Artisanal kombucha from our partners at Frog Juice.',
        prices: [{ amount: 6.0 }],
      },
    ],
  },
  {
        name: 'Customizations',
        note: 'One complimentary flavor is included with any drink. Whole milk and half and half are standard; soy, oat, and almond milk are available. Decaf is available.',
        items: [
          { name: 'Additional Flavor', prices: [{ amount: 0.5 }] },
          { name: 'Alt Milk (soy, oat, or almond)', prices: [{ amount: 0.75 }] },
          { name: 'Chaga Add-In', prices: [{ amount: 1.5 }] },
              ],
  },
  ];

/**
 * Flavor list - rendered as real HTML text on the Menu page (scannable on
 * mobile, readable by Google). One flavor is complimentary with each
 * eligible drink; additional flavors are $0.50 each.
 */
export const FLAVORS = [
    'Butter pecan',
    'Butterscotch',
    'Blueberry',
    'Brown sugar',
    'Candied orange',
    'Caramel',
    'Chai',
    'Chocolate',
    'Cinnamon bun',
    'Cookie butter',
    'French vanilla',
    'Lavender',
    'Maple pancake',
    'Peanut butter',
    'Pumpkin spice',
    'Roasted hazelnut',
    'Sugar-free caramel',
    'Sugar-free vanilla',
    'Toasted marshmallow',
    'White chocolate',
  ];

/** Loose leaf teas with tasting notes, rendered on the Menu page. */
export const TEAS: { name: string; notes?: string }[] = [
    { name: 'Chamomile', notes: 'floral, apple, sweet strawberry' },
    { name: 'Clear Heart White Tea', notes: 'tangerine, allspice, rose water' },
    { name: 'Earl Grey', notes: 'blue cornflower, bergamot, citrus' },
    { name: 'Formosa Green Tea', notes: 'sweet corn, opal apple, mung bean' },
    { name: 'Honey Alpine Black Tea', notes: 'Madagascar vanilla, sandalwood, brûlée' },
    { name: 'Honey Orchid Oolong Tea', notes: 'lychee, elderflower, clover honey' },
    { name: 'Peppermint' },
  ];


/**
 * Drinks from the shop's specials board (posted December 27, 2026). No prices
 * were posted. Shown on the Menu page and in the specials pop-up.
 *
 * When the board changes: update this list, SPECIALS_POSTED, and
 * public/images/specials-board.webp. A new SPECIALS_POSTED date shows the
 * pop-up again to people who already closed it. Empty the list to remove both
 * the pop-up and the Menu section.
 */
export const SPECIALS_POSTED = '2026-12-27';
export const SPECIALS: { name: string; flavors: string }[] = [
  { name: 'I Am Protected', flavors: 'White chocolate, peppermint, and vanilla.' },
  { name: 'Money Comes to Me', flavors: 'Pumpkin, maple pancake, vanilla, and cinnamon powder.' },
  { name: 'I Attract What I Need', flavors: 'Apple, spiced brown sugar, honey, and caramel.' },
];

export const formatPrice = (p: Price) =>
    `${p.label ? `${p.label} ` : ''}$${p.amount.toFixed(2).replace(/\.00$/, '')}`;
