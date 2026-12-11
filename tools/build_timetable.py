"""Build timetable.js for the SAADI app from the reception timetable (markdown tables copied from the SAADI Hub / JustGo).
Run from the repo root:
  python -I tools/build_timetable.py "../../areas/saadi/operations/docs/reception-claude-pack/3 - SAADI class timetable.md"
Re-run it whenever the timetable changes, then commit and push."""
import json, re, sys

# Only these class types go in the app's timetable (Dave, 11 Dec 2026). Others are booked from the Book tab.
SPRING_TYPES = {'Recreational'}
KEEP = {'Play Gym', 'Parent and Child', 'Pre School', 'Recreational', 'Youth Gym', 'SEN Play Gym', 'Home Education'}
DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
COLOURS = ['ORANGE', 'YELLOW', 'BLUE', 'RED', 'GREEN', 'PURPLE']
DAYWORD = re.compile(r'\b(MON|MONDAY|TUE|TUES|TUESDAY|WED|WEDS|WEDNESDAY|THU|THURSDAY|FRI|FRIDAY|SAT|SATURDAY|SUN|SUNDAY)\b', re.I)
TIMEWORD = re.compile(r'\b\d{1,2}([.:]\d{2})?\s*-\s*\d{1,2}[.:]\d{2}\s*(AM|PM)?\b|\b\d{1,2}([.:]\d{2})?\s*-\s*\d{1,2}([.:]\d{2})?\s*(AM|PM)\b|\b\d{1,2}([.:]\d{2})?\s*(AM|PM)\b', re.I)

def tidy(name, section):
    """'YEAR 1 - 2 / TUE 4PM / BLUE / MIXED' -> ('Year 1–2', 'Blue', 'Mixed')"""
    parts = [p.strip() for p in name.replace(' copy', '').split('/') if p.strip()]
    colour, who, keep = '', '', []
    for p in parts:
        u = p.upper()
        if u in COLOURS: colour = p.title(); continue
        if u in ('MIXED', 'GIRLS', 'BOYS'): who = p.title(); continue
        p = TIMEWORD.sub('', DAYWORD.sub('', p)).strip(' -/')
        for c in COLOURS:                                   # 'YEAR 6 + SAT 9.45AM / PURPLE'
            if re.search(r'\b' + c + r'\b', p, re.I): colour = c.title(); p = re.sub(r'\b' + c + r'\b', '', p, flags=re.I).strip(' -/')
        if p: keep.append(p)
    label = ' '.join(keep)
    label = re.sub(r'\s*-\s*', '–', label); label = re.sub(r'\s+', ' ', label).strip()
    if label.isupper() or label.upper() == label: label = label.capitalize()
    label = re.sub(r'\b(year|reception|novice|boys|aged)\b', lambda m: m.group(1).capitalize(), label, flags=re.I)
    label = label.replace('Home ed session', 'Home Education').replace('Monday home ed session', 'Home Education')
    label = re.sub(r'\s*\+', '+', label); label = re.sub(r'(\d)\s*(?:&|and)\s*(\d)', r'\1–\2', label)
    label = re.sub(r'Reception (?:&|and) Year 1', 'Reception–Year 1', label)
    label = re.sub(r'[()]', '', label).strip()
    if section in ('Novice', 'Novice Plus', 'Youth Gym'):
        label = re.sub(r'^(Boys )?Novice( plus)?( 2 hour)?', '', label, flags=re.I).strip() or section
        if label == 'Youth Gym': label = section
    if section == 'Advanced Recreational': label = '2 hours'
    if section == 'Novice Plus': who = 'Boys'
    if not label or label.lower() == section.lower(): label = section
    return label, colour, who

rows, section = [], None
for line in open(sys.argv[1], encoding='utf-8'):
    m = re.match(r'^## (.+)', line)
    if m: section = m.group(1).strip(); continue
    cells = [c.strip() for c in line.strip().strip('|').split('|')]
    if section in KEEP and len(cells) == 4 and cells[0] in DAYS:
        link = re.search(r'\((https://[^)]+)\)', cells[3])
        if section in SPRING_TYPES: continue                # these come from the Spring 2027 JustGo list below
        label, colour, who = tidy(cells[2], section)
        rows.append({'day': DAYS.index(cells[0]), 'time': cells[1], 'type': section, 'name': label,
                     'colour': colour, 'who': who, 'link': link.group(1) if link else ''})

# Recreational shows Spring 2027 (Dave, 11 Dec 2026): Rec renewals/bookings for next term are open, while the
# other types stay on this term's links until the Christmas break. tools/spring2027_rec.csv was read from the
# public JustGo Recreational page (class GUIDs). All Rec classes are 1 hour.
import csv
PUBLIC = 'https://mybg.british-gymnastics.org/Workbench/i/r/Public/ClassBookingsPublic/B0DF64DC-1886-452A-8CA0-7A014813207E/class/'
CODES = {'O': 'Orange', 'Y': 'Yellow', 'B': 'Blue', 'R': 'Red', 'G': 'Green', 'P': 'Purple'}
WHO = {'M': 'Mixed', 'G': 'Girls', 'B': 'Boys'}
DSHORT = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
def fmt(mins):
    h, m = divmod(mins, 60); ap = 'am' if h < 12 else 'pm'; h = h % 12 or 12
    return f'{h}{ap}' if m == 0 else f'{h}:{m:02d}{ap}'
for r in csv.DictReader(open(sys.argv[0].replace('build_timetable.py', 'spring2027_rec.csv'), encoding='utf-8')):
    hh, mm = map(int, r['start'].split(':')); st = hh * 60 + mm
    label = re.sub(r'\bYears\b', 'Year', r['label']).replace('Aged 4 & Reception', 'Aged 4 and Reception')
    label, _, _ = tidy(label, 'Recreational')
    rows.append({'day': DSHORT.index(r['day']), 'time': fmt(st) + '–' + fmt(st + 60), 'type': 'Recreational', 'name': label,
                 'colour': CODES[r['colour']], 'who': WHO[r['who']], 'link': PUBLIC + r['id'], 'term': 'Spring 2027'})

def start(t):
    m = re.match(r'(\d{1,2})(?::(\d{2}))?(am|pm)', t)
    h = int(m.group(1)) % 12 + (12 if m.group(3) == 'pm' else 0); return h * 60 + int(m.group(2) or 0)
rows.sort(key=lambda r: (r['day'], start(r['time']), r['type'], r['name']))
with open('timetable.js', 'w', encoding='utf-8', newline='\n') as f:
    f.write('// Made by tools/build_timetable.py from the reception timetable. Do not edit by hand: re-run the script.\n')
    f.write('window.SAADI_TIMETABLE = ' + json.dumps({'source': 'Recreational: Spring term 2027 (from Sat 2 Jan). Other classes: this term', 'classes': rows}, ensure_ascii=False, indent=0) + ';\n')
print(len(rows), 'classes')
for r in rows[:4] + rows[60:66]: print(r['day'], r['time'], r['type'], '|', r['name'], r['colour'], r['who'])
