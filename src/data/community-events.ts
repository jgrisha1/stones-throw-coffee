/**
 * Knoxville happenings that are NOT Stone's Throw events: festivals, light
 * shows, and community events run by other organizations. They show in the
 * "Around Knoxville" section of the Events page, link out to the organizer,
 * and drop off automatically once `end` has passed (the site rebuilds on every
 * push, so stale items clear the next time anything is deployed).
 *
 * RULES: facts only (date, time, place, a one-line blurb) in our own words, no
 * ticket prices, no personal names, and always link to the organizer's own
 * page. Times are Eastern. Source: Visit Knoxville flyers, Nov 2026.
 */

export interface CommunityEvent {
  title: string;
  /** Shown as written, e.g. "Sunday, December 6, 3:30 to 5:30 PM" */
  when: string;
  where?: string;
  blurb: string;
  /** Organizer's page */
  url: string;
  /** Link text, e.g. "FilmFestKnox.com" */
  linkLabel: string;
  start: string; // ISO, used for sorting
  end: string; // ISO, item is hidden after this moment
}

export const COMMUNITY_EVENTS: CommunityEvent[] = [
  {
    title: 'Holidays on Ice',
    when: 'Through January 3, 2027 (hours vary by day)',
    where: 'Market Square',
    blurb:
      'Outdoor ice skating in the heart of downtown, with themed nights, skate parties, and Sunday ice cream sundaes.',
    url: 'https://www.knoxvilletn.gov/1013/Knoxvilles-Holidays-on-Ice',
    linkLabel: 'City of Knoxville',
    start: '2026-11-27T12:00:00-05:00',
    end: '2027-01-03T21:00:00-05:00',
  },
  {
    title: 'Downtown Knoxville Peppermint Trail',
    when: 'Through January 3, 2027',
    where: 'Downtown Knoxville',
    blurb: 'A trail of peppermint treats and holiday finds at cafes, shops, and restaurants downtown.',
    url: 'https://www.visitknoxville.com/event/downtown-knoxville-peppermint-trail/36435/',
    linkLabel: 'Visit Knoxville',
    start: '2026-11-27T00:00:00-05:00',
    end: '2027-01-03T23:59:00-05:00',
  },
  {
    title: 'Light Up Lakeshore',
    when: 'Nightly through January 1, 2027',
    where: 'Lakeshore Park, 5930 Lyons View Pike',
    blurb:
      'Holiday lights in the park to raise money for Lakeshore Park Conservancy.',
    url: 'https://www.visitknoxville.com/event/light-up-lakeshore/36146/',
    linkLabel: 'Visit Knoxville',
    start: '2026-11-29T00:00:00-05:00',
    end: '2027-01-01T23:59:00-05:00',
  },
  {
    title: 'New Year’s Eve at the Sunsphere',
    when: 'Thursday, December 31, 9 PM to 12:15 AM',
    where: 'Festival Lawn at World’s Fair Park',
    blurb:
      'An alcohol-free, family-friendly night with food trucks, live music, a silent disco, and a ball drop from the Sunsphere at midnight.',
    url: 'https://www.knoxvilletn.gov/1007/New-Years-Eve-at-the-Sunsphere',
    linkLabel: 'City of Knoxville',
    start: '2026-12-31T21:00:00-05:00',
    end: '2027-01-01T00:15:00-05:00',
  },
  {
    title: 'Market Square Farmers Market',
    when: 'Saturdays through March, 10 AM to 2 PM (back January 9, 2027)',
    where: 'Market Square',
    blurb: 'A producer-only winter market with local produce, eggs, honey, baked goods, plants, and crafts.',
    url: 'https://www.nourishknoxville.org/market-square/',
    linkLabel: 'Nourish Knoxville',
    start: '2027-01-09T10:00:00-05:00',
    end: '2027-03-27T14:00:00-04:00',
  },
  {
    title: 'Japanese New Year Celebration',
    when: 'Sunday, January 10, 2027, 2 to 3:30 PM',
    where: 'East Tennessee History Center, 601 South Gay Street',
    blurb:
      'Mochi pounding and tasting, shamisen music, first-of-the-year calligraphy, and traditional games, hosted by the Asian Culture Center. Tickets are limited.',
    url: 'https://www.asianculturetn.org/japanese-outreach-program/',
    linkLabel: 'Asian Culture Center of Tennessee',
    start: '2027-01-10T14:00:00-05:00',
    end: '2027-01-10T15:30:00-05:00',
  },
  {
    title: 'MLK Celebration Concert',
    when: 'Sunday, January 17, 2027, 3 PM',
    where: 'Bijou Theatre',
    blurb:
      'The Knoxville Symphony honors Dr. Martin Luther King Jr., in partnership with the Bijou Theatre and Beck Cultural Exchange Center. Open to the public.',
    url: 'https://knoxvillesymphony.com/concert/mlk-concert/',
    linkLabel: 'Knoxville Symphony',
    start: '2027-01-17T15:00:00-05:00',
    end: '2027-01-17T18:00:00-05:00',
  },
  {
    title: 'Sunset at the Sunsphere',
    when: 'First Fridays, November to March (check the organizer for dates)',
    where: 'Sunsphere Observation Deck',
    blurb:
      'Watch the sunset over Knoxville from the observation deck, with refreshments and a featured local maker. Times vary with sunset.',
    url: 'https://sunspheresunsets.com/',
    linkLabel: 'SunsphereSunsets.com',
    start: '2027-01-08T00:00:00-05:00',
    end: '2027-03-05T23:59:00-05:00',
  },
  {
    title: 'Mighty Musical Monday',
    when: 'Monday, January 4, 2027, 12 PM',
    where: 'Tennessee Theatre',
    blurb: 'A lunchtime organ concert on the theatre’s Mighty Wurlitzer. Open to the public.',
    url: 'https://www.tennesseetheatre.com/events/detail/mighty-musical-monday-30',
    linkLabel: 'Tennessee Theatre',
    start: '2027-01-04T12:00:00-05:00',
    end: '2027-01-04T13:30:00-05:00',
  },
  {
    title: 'Second Sunday Art Activity',
    when: 'Sundays, January 10 and February 14, 2027, 1 to 4 PM',
    where: 'Knoxville Museum of Art',
    blurb: 'A drop-in, hands-on art activity for families, taught by a certified art teacher.',
    url: 'https://knoxart.org/events/',
    linkLabel: 'Knoxville Museum of Art',
    start: '2027-01-10T13:00:00-05:00',
    end: '2027-02-14T16:00:00-05:00',
  },
  {
    title: 'Dogwood Arts House & Garden Show',
    when: 'Friday to Sunday, February 5 to 7, 2027',
    where: 'Knoxville Convention Center, 701 Henley Street',
    blurb: 'Garden displays and home and yard vendors, presented by Dogwood Arts.',
    url: 'https://www.dogwoodarts.com/event-details/house-garden-show-3',
    linkLabel: 'Dogwood Arts',
    start: '2027-02-05T00:00:00-05:00',
    end: '2027-02-07T23:59:00-05:00',
  },
];
