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
    when: 'Fridays: January 8 at 5 PM, February 5 at 5:30 PM, and March 5 at 6 PM',
    where: 'Sunsphere Observation Deck, 810 Clinch Avenue',
    blurb: 'Watch the sunset over Knoxville from the observation deck, with refreshments. Each one lasts an hour.',
    url: 'https://shop.visitknoxville.com/products/sunsphere-sunset',
    linkLabel: 'Visit Knoxville',
    start: '2027-01-08T17:00:00-05:00',
    end: '2027-03-05T19:00:00-05:00',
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
  {
    title: 'Lunar New Year Storytime',
    when: 'Sunday, February 7, 2027, 1 to 2 PM',
    where: 'Tennessee Valley Unitarian Universalist Church, 2931 Kingston Pike',
    blurb:
      'Lunar New Year and spring stories for all ages, with optional crafts and activities after, from the Children’s Diversity and Justice Library.',
    url: 'https://www.cdjlibrary.org/events',
    linkLabel: 'Children’s Diversity and Justice Library',
    start: '2027-02-07T13:00:00-05:00',
    end: '2027-02-07T14:00:00-05:00',
  },
  {
    title: 'Let It Shine: The American Civil Rights Movement',
    when: 'Thursday, February 25, 2027, 2 PM',
    where: 'Farragut Community Center, 239 Jamestown Boulevard',
    blurb:
      'A family-friendly play for Black History Month, hosted by the Farragut Museum. Recommended for third graders through adults.',
    url: 'https://www.visitknoxville.com/event/let-it-shine%3a-the-american-civil-rights-movement/37285/',
    linkLabel: 'Visit Knoxville',
    start: '2027-02-25T14:00:00-05:00',
    end: '2027-02-25T16:00:00-05:00',
  },
];
