// SAADI app content. Edit this file when prices, term dates or tiles change, then commit and push.
// The Book tab matches the home page of saadigymnastics.co.uk (same classes, ages, prices and links).
// The timetable lives in timetable.js (made by tools/build_timetable.py).
(function () {
  const ORG = 'https://mybg.british-gymnastics.org/Workbench/i/r/public/ClassBookingsPublic/B0DF64DC-1886-452A-8CA0-7A014813207E/';
  const D = ORG + 'discipline/';

  window.SAADI = {
    updated: '17 December 2026',
    website: 'https://www.saadigymnastics.co.uk',
    allClasses: ORG,

    // Book tab, in the same style as the website home page (17 Dec 2026). Keep names, ages, days and prices the same as the website.
    // lo and hi = the ages the age buttons match. ink = heading text colour (dark if empty).
    quick: [
      { name: 'Play Gym', age: '0 to 5 years', when: 'Mon to Fri and Sun', price: '£5', link: D + '4FA2D2C5-62FC-4C62-81E2-DD7DA9EA0D22' },
      { name: 'Parent & Child', age: '2 to 3 years', when: 'Mon, Wed and Fri', price: '£9', link: D + 'B05472D9-8999-405F-BAE1-73562EF07B86' },
      { name: 'Pre-School', age: '3 to 4 years', when: 'Mon, Tue, Wed and Fri', price: '£11', link: D + 'B8DD35F6-E561-4C72-BA20-D44583918D49' }
    ],
    // Seasonal box: disappears by itself after the 'until' date. Delete or change it for the next holiday.
    season: { title: 'Christmas at SAADI', dates: '21 to 23 December', until: '2026-12-23', items: [
      { icon: '🎄', name: 'Christmas Play Gym', when: 'Mon, Tue and Wed, 9:30am. 3 months to 7 years', button: 'Book £5', link: 'https://mybg.british-gymnastics.org/weblets/Load/ClassBookings/4e3711f6-74cc-47bc-b44a-9088000adaf6/B0DF64DC-1886-452A-8CA0-7A014813207E/agegroup/408' },
      { icon: '🤸', name: 'Older Free Gym', when: 'Wed, 11am to 12:30pm. 5 to 12 years', button: 'Book £7', link: 'https://mybg.british-gymnastics.org/Workbench/i/r/public/ClassBookingsPublic/B0DF64DC-1886-452A-8CA0-7A014813207E/discipline/4FA2D2C5-62FC-4C62-81E2-DD7DA9EA0D22' },
      { icon: '⛄', name: 'SEN Christmas Play Gym', when: 'Wed, 1pm. 0 to 12 years', button: 'Book £5', link: 'https://mybg.british-gymnastics.org/Workbench/i/r/public/ClassBookingsPublic/B0DF64DC-1886-452A-8CA0-7A014813207E/discipline/CEF89072-AF9E-4FEF-90C2-FF2F2C25FE18' },
      { icon: '🎁', name: 'Christmas Holiday Camp', when: 'Mon and Tue, 11am to 3pm. 4 to 14 years', button: 'Book £30', link: 'https://mybg.british-gymnastics.org/Workbench/i/r/public/ClassBookingsPublic/details/4363D3A0-B124-4226-BD96-9404A51D8F54' }
    ] },
    classes: [
      { name: 'Play Gym', age: '0 to 5 years', lo: 0, hi: 5, about: 'Soft-play gymnastics you explore together.', when: 'Mon to Fri and Sun', price: '£5', per: 'a session', button: 'Book a session', colour: '#E84187', ink: '', link: D + '4FA2D2C5-62FC-4C62-81E2-DD7DA9EA0D22' },
      { name: 'Parent & Child', age: '2 to 3 years', lo: 2, hi: 3, about: 'You join in while they build confidence and balance.', when: 'Mon, Wed and Fri', price: '£9', per: 'a session', button: 'Book a session', colour: '#E84187', ink: '', link: D + 'B05472D9-8999-405F-BAE1-73562EF07B86' },
      { name: 'Pre-School', age: '3 to 4 years', lo: 3, hi: 4, about: 'First shapes, jumps and rolls, through play.', when: 'Mon, Tue, Wed, Fri and Sat', price: '£11', per: 'a session. Saturdays by the term', button: 'Book a session', colour: '#E84187', ink: '', link: D + 'B8DD35F6-E561-4C72-BA20-D44583918D49' },
      { name: 'Recreational', age: '4 to 16 years', lo: 4, hi: 16, about: 'Strength, coordination and core skills, grouped by school year.', when: 'Every day, 1 hour', price: '£15', per: 'a class', button: 'Book a trial', colour: '#E8822F', ink: '', link: D + '4E5144A9-20E6-4321-A289-18A12F8645C9' },
      { name: 'Novice', age: '6 to 12 years', lo: 6, hi: 12, about: 'Extra time to polish technique. Entry is by trial.', when: 'Mon to Fri and Sun, 1¼ hours', price: '£17', per: 'trial, then £71 a month', button: 'Ask about trials', colour: '#FBD43A', ink: '', link: 'https://www.saadigymnastics.co.uk/squadtrialsmailinglist' },
      { name: 'Novice Plus', age: '7 to 13 years', lo: 7, hi: 13, about: 'More training for boys and girls who are ready after Novice.', when: 'Thu, and Sat for boys, 2 hours', price: '£22', per: 'trial, then £92 a month', button: 'Ask about trials', colour: '#00AEB7', ink: '', link: 'https://www.saadigymnastics.co.uk/squadtrialsmailinglist' },
      { name: 'Youth Gym', age: '11 to 16 years', lo: 11, hi: 16, about: 'Train at your own pace alongside your friends.', when: 'Friday 6pm to 8pm', price: '£16', per: 'pay as you go', button: 'Book a session', colour: '#8F286B', ink: '#fff', link: D + 'DDB908AC-AA5C-443F-9535-E389D00241F8' },
      { name: 'Squads', age: 'By trial or invitation', lo: 4, hi: 16, about: 'Artistic gymnastics, from Beginner to Women\'s Artistic.', when: '', price: '', per: 'Entry is by trial', button: 'See squad trials', colour: '#0071B3', ink: '#fff', link: D + '2FEE80D1-6F1E-4167-9EA5-64A2D91B1A44' },
      { name: 'SEN Play Gym', age: '0 to 13 years', lo: 0, hi: 13, about: 'A relaxed session for children with special educational needs.', when: 'Thursday 1pm to 2:15pm', price: '£5', per: 'a session', button: 'Book a session', colour: '#6BA526', ink: '', link: D + 'CEF89072-AF9E-4FEF-90C2-FF2F2C25FE18' },
      { name: 'Home Education', age: '6 years and over', lo: 6, hi: 16, about: 'Structured sessions that build fitness and skill.', when: '1 hour', price: '£10', per: 'a session', button: 'Book a session', colour: '#6BA526', ink: '', link: D + 'C5BBA5DA-7A32-47BE-9868-CBF9BA696A00' },
      { name: 'Holiday Camps', age: '4 to 12 years', lo: 4, hi: 12, about: 'A full day of gymnastics and games in the school holidays.', when: 'Usually 10am to 3pm', price: '£30', per: 'a day', button: 'Book a day', colour: '#FBD43A', ink: '', link: D + '5CFED0E0-93D9-4CC1-BE5E-ADACEA0B8993' },
      { name: 'One 2 One', age: '5 to 16 years', lo: 5, hi: 16, about: 'Personal coaching for individual goals and technique.', when: '1 hour', price: '£50', per: 'a session', button: 'Book a session', colour: '#8F286B', ink: '#fff', link: D + 'FD54DC30-ACAE-4709-8DD5-4956BD336D9F' },
      { name: 'Birthday Parties', age: '5 years and under', lo: 0, hi: 5, about: 'An hour in the gym, then 45 minutes in our cafe.', when: '', price: '£300', per: 'a party', button: 'Book a party', colour: '#8F286B', ink: '#fff', link: D + '72E4BBE2-7718-4ABE-A020-76A0181C195C' }
    ],

    // colour = a pathway-style colour for the row marker
    prices: [
      { name: 'Play Gym', price: '£5', note: 'a session, pay as you go', colour: '#E84187' },
      { name: 'Parent & Child', price: '£9', note: 'a session, pay as you go', colour: '#E84187' },
      { name: 'Pre-School', price: '£11', note: 'a session, pay as you go. Saturdays: £110 for the Spring term', colour: '#E84187' },
      { name: 'Recreational', price: '£15', note: 'per class, paid termly', colour: '#E88230' },
      { name: 'Novice', price: '£71', note: 'a month for a 1¼-hour class (trial £17)', colour: '#FBD43A' },
      { name: 'Novice Plus (boys and girls, 7-13)', price: '£92', note: 'a month for a 2-hour class (trial £22)', colour: '#00AEB7' },
      { name: 'Youth Gym', price: '£16', note: 'pay as you go', colour: '#8F286B' },
      { name: 'SEN Play Gym', price: '£5', note: 'per session, pay as you go', colour: '#6AA525' },
      { name: 'Home Education', price: '£10', note: 'per session, pay as you go', colour: '#6AA525' },
      { name: 'Holiday Camps', price: '£30', note: 'per day (usually 10am–3pm)', colour: '#F8D438' },
      { name: 'One 2 One', price: '£50', note: 'per session', colour: '#90276A' },
      { name: 'Birthday Parties', price: '£300', note: 'per party', colour: '#90276A' }
    ],

    termsIntro: 'Classes run for around 40 weeks a year, over three terms.',
    terms: [
      { name: 'Autumn 2026', dates: 'Tue 1 Sep – Sun 20 Dec 2026', start: '2026-09-01', end: '2026-12-20',
        lines: ['15 teaching weeks (14 for Monday classes)', 'Half-term break: Mon 26 Oct – Sun 1 Nov', 'Skills Progression Weeks: Mon 7 – Sun 20 Dec'] },
      { name: 'Spring 2027', sub: 'Recreational and Pre-School', dates: 'Sat 2 Jan – Thu 25 Mar 2027', start: '2027-01-02', end: '2027-03-25',
        lines: ['11 teaching weeks (10 for Friday classes)', 'No classes: Sun 7 Feb, and Mon 15 – Sat 20 Feb (half term)', 'Skills Progression Weeks: Mon 8 – Sun 21 Mar (Recreational only)'] },
      { name: 'Summer 2027', sub: 'Recreational', dates: 'Mon 12 Apr – Sun 25 Jul 2027', start: '2027-04-12', end: '2027-07-25',
        lines: ['14 teaching weeks (13 for Monday classes)', 'Half-term break: Mon 31 May – Sun 6 Jun', 'Skills Progression Weeks: Mon 12 – Sun 25 Jul'] },
      { name: 'Summer 2027', sub: 'Pre-School', dates: 'Mon 12 Apr – Sun 18 Jul 2027', start: '2027-04-12', end: '2027-07-18',
        lines: ['14 teaching weeks (13 for Monday classes)', 'Half-term break: Mon 31 May – Sun 6 Jun'] }
    ]
  };
})();
