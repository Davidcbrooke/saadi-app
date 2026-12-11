// SAADI app content. Edit this file when prices, term dates or tiles change, then commit and push.
// The tiles match the "Which class is right for you?" tiles on saadigymnastics.co.uk (same order, ages and JustGo links).
// The timetable lives in timetable.js (made by tools/build_timetable.py).
(function () {
  const ORG = 'https://mybg.british-gymnastics.org/Workbench/i/r/public/ClassBookingsPublic/B0DF64DC-1886-452A-8CA0-7A014813207E/';
  const IMG = 'https://mybg.british-gymnastics.org/store/downloadpublic?f=';
  const t = (name, age, id, img, p, type) => ({ name, age, link: ORG + 'discipline/' + id, image: IMG + img + '&t=justgobookingattachment&p=' + p + '&p1=2', type });

  window.SAADI = {
    updated: '11 December 2026',
    website: 'https://www.saadigymnastics.co.uk',
    allClasses: ORG,

    tiles: [
      t('Play Gym', '0–5 yrs', '4FA2D2C5-62FC-4C62-81E2-DD7DA9EA0D22', 'Prefix_d3e280563a2b4a3ca0be96b48449b076__CLASSTEMPLATESJUSTGO5.png', 25, 'Play Gym'),
      t('Parent and Child', '2–3 yrs', 'B05472D9-8999-405F-BAE1-73562EF07B86', 'Prefix_bed4ff1167334f3384a7bcdbe2f19fa5__NOOVERLAYCLASSTEMPLATES202416.png', 18, 'Parent and Child'),
      t('Pre School', '3–4 yrs', 'B8DD35F6-E561-4C72-BA20-D44583918D49', 'Prefix_ab6fc1b9f0bf4abeb53bdd32045bd774__NOOVERLAYCLASSTEMPLATES202417.png', 17, 'Pre School'),
      t('Recreational', '4–16 yrs', '4E5144A9-20E6-4321-A289-18A12F8645C9', 'Prefix_f81e2608a8da4f09b81b5f7a7f3e4780__NOOVERLAYCLASSTEMPLATES202418.png', 1, 'Recreational'),
      t('Squad Trials', '', '2FEE80D1-6F1E-4167-9EA5-64A2D91B1A44', 'Prefix_1a79fb294f7f47738a6386068a577ef0__squadtrialsjustgo.jpg', 858, ''),
      t('SEN Play Gym', '0–13 yrs', 'CEF89072-AF9E-4FEF-90C2-FF2F2C25FE18', 'Prefix_b59be6cd9c384be18b974b744a2aebe3__NOOVERLAYCLASSTEMPLATES202424.png', 35, 'SEN Play Gym'),
      t('Home Education', '6+ yrs', 'C5BBA5DA-7A32-47BE-9868-CBF9BA696A00', 'Prefix_144fe9ca0c144289b83db518f99e3384__NOOVERLAYCLASSTEMPLATES202423.png', 20, 'Home Education'),
      t('Youth Gym', '11–16 yrs', 'DDB908AC-AA5C-443F-9535-E389D00241F8', 'Prefix_ee2c8cd43a4e4b78a23763ce9b920ddb__CLASSTEMPLATESJUSTGO8.png', 19, 'Youth Gym'),
      t('Holiday Camps', '4–12 yrs', '5CFED0E0-93D9-4CC1-BE5E-ADACEA0B8993', 'Prefix_5831c437153d411fa81904c6bfc3b97b__CLASSTEMPLATESJUSTGO10.png', 34, ''),
      t('Birthday Parties', '5 yrs & under', '72E4BBE2-7718-4ABE-A020-76A0181C195C', 'Prefix_779dbd3943c24369b0cddb9b99d627f5__CLASSTEMPLATES2025VIDEO2.png', 804, ''),
      t('One 2 One Coaching', '5–16 yrs', 'FD54DC30-ACAE-4709-8DD5-4956BD336D9F', 'Prefix_e1e7f88d5c994adaaf111efef6c8e446__CLASSTEMPLATESJUSTGO6.png', 33, '')
    ],

    // colour = a pathway-style colour for the row marker
    prices: [
      { name: 'Play Gym', price: '£5', note: 'booked in advance, £6 on the door', colour: '#E84187' },
      { name: 'Parent & Child', price: '£8', note: 'per class, paid termly, or £9 pay as you go', colour: '#E84187' },
      { name: 'Pre-School', price: '£10', note: 'per class, paid termly, or £11 pay as you go', colour: '#E84187' },
      { name: 'Recreational', price: '£15', note: 'per class, paid termly', colour: '#E88230' },
      { name: 'Advanced Recreational', price: '£24', note: 'per 2-hour class, paid termly', colour: '#E88230' },
      { name: 'Novice', price: '£17', note: 'per 1¼-hour class, paid termly', colour: '#0071B3' },
      { name: 'Novice Plus (boys 7–11)', price: '£92', note: 'a month for a 2-hour Saturday class (trial £22)', colour: '#0071B3' },
      { name: 'Youth Gym', price: '£16', note: 'pay as you go', colour: '#01AFB8' },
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
