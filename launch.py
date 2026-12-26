"""Run once on launch day, from the project folder: python3 launch.py
Makes the site visible to Google and removes the "Website preview" line. Safe to run twice."""
import glob, re
KEEP_HIDDEN = {'site/404.html', 'site/thanks.html'}
changed = []
for f in sorted(glob.glob('site/*.html')):
    old = new = open(f, encoding='utf-8').read()
    if f not in KEEP_HIDDEN:
        new = re.sub(r'<meta name="robots" content="noindex, nofollow">(<!--.*?-->)?\n?', '', new)
    new = re.sub(r'<p class="preview-note">.*?</p>', '', new)
    if new != old:
        open(f, 'w', encoding='utf-8').write(new)
        changed.append(f)
if 'Placeholder.' in open('site/privacy.html', encoding='utf-8').read():
    print('STOP: site/privacy.html is still a placeholder. The pharmacy has to send its own notice first.')
print(f'{len(changed)} pages updated')
