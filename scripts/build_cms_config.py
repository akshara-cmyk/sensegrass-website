"""Generate public/admin/config.yml (Decap CMS) from the content JSON files."""
import json
import re

import os
SITE = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))

PAGES = [('home', 'Home page'), ('landscapes', 'Home · YieldSync / TerrainSync tabs'), ('platform', 'Platform'),
         ('solutions', 'Solutions'), ('impact', 'Impact'), ('company', 'Company'), ('investors', 'Investors'),
         ('demo', 'Book a demo')]
SITE_FILES = [('nav', 'Navigation bar'), ('footer', 'Footer'), ('seo', 'Page titles and search descriptions')]

KEY_LABELS = {
    't': 'Title', 'd': 'Description', 'b': 'Body', 'n': 'Number / small label', 'q': 'Question', 'a': 'Answer',
    'v': 'Value', 'k': 'Label', 'tag': 'Tag', 'tags': 'Tags', 'name': 'Name', 'role': 'Role', 'g': 'Group',
    'items': 'Items (one per line)', 'caps': 'Capabilities (one per line)', 'p': 'Product / label', 'place': 'Place',
    'status': 'Status', 'headline': 'Headline', 'problem': 'The problem', 'solution': 'What Sensegrass does',
    'who': 'Who it is for', 'cta': 'Button text', 'wf': 'Example workflow steps', 'land': 'Landscape',
    'title': 'Title', 'description': 'Description', 'siteName': 'Site name', 'dot': 'Dot colour (advanced)',
    'fx': 'Anchor X on image, 0–1 (advanced)', 'fy': 'Anchor Y on image, 0–1 (advanced)',
    'top': 'Label above the image (advanced)', 'left': 'Label on the left (advanced)', 'cols': 'Columns (advanced)',
}
LIST_LABELS = {
    'stages': 'Living Rock stages', 'problems': 'The four problems', 'proof': 'Proof figures', 'faqs': 'FAQ',
    'awards': 'Awards / recognition', 'tabs': 'Tabs', 'terrainCallouts': 'TerrainSync callouts (per stage, two each)',
    'yieldCallouts': 'YieldSync callouts (per stage, two each)', 'terrainStages': 'TerrainSync stage names',
    'yieldStages': 'YieldSync stage names', 'links': 'Menu links', 'layers': 'Architecture layers',
    'groups': 'Sense / Think / Act groups', 'tools': 'Detectors', 'tech': 'Technology', 'solutions': 'Solutions',
    'industries': 'Industries', 'results': 'Results figures', 'cases': 'Case studies', 'rules': 'Measurement rules',
    'chapters': 'Story chapters', 'team': 'Team', 'partners': 'Partner types', 'news': 'News items',
    'thesis': 'Investment thesis', 'model': 'Business model', 'traction': 'Traction figures', 'steps': 'Next steps',
}


def human(key):
    s = re.sub(r'([a-z0-9])([A-Z])', r'\1 \2', key).replace('_', ' ')
    return s[:1].upper() + s[1:]


def short(text, n=60):
    text = re.sub(r'\s+', ' ', str(text)).strip()
    return text if len(text) <= n else text[:n - 1].rstrip() + '…'


def field_for(name, value, label=None):
    label = label or KEY_LABELS.get(name, human(name))
    if isinstance(value, bool): return {'name': name, 'label': label, 'widget': 'boolean'}
    if isinstance(value, (int, float)): return {'name': name, 'label': label, 'widget': 'number', 'value_type': 'float' if isinstance(value, float) else 'int'}
    if isinstance(value, str):
        w = 'text' if (len(value) > 70 or '\n' in value) else 'string'
        return {'name': name, 'label': label, 'widget': w}
    if isinstance(value, list):
        return list_field(name, value, label)
    if isinstance(value, dict):
        return {'name': name, 'label': label, 'widget': 'object', 'collapsed': True,
                'fields': [field_for(k, v) for k, v in value.items()]}
    return {'name': name, 'label': label, 'widget': 'string'}


def list_field(name, value, label=None):
    label = label or LIST_LABELS.get(name, human(name))
    if not value or all(isinstance(x, str) for x in value):
        return {'name': name, 'label': label, 'widget': 'list', 'field': {'name': 'item', 'label': 'Item', 'widget': 'string'}}
    if all(isinstance(x, list) for x in value):  # e.g. [key, label] pairs
        return {'name': name, 'label': label, 'widget': 'list', 'field': {'name': 'item', 'label': 'Item', 'widget': 'list'}}
    keys = []
    for item in value:
        for k in item:
            if k not in keys: keys.append(k)
    sample = {k: next((it[k] for it in value if k in it), '') for k in keys}
    summary_key = next((k for k in ('t', 'q', 'name', 'k', 'v', 'tag') if k in keys), keys[0])
    return {'name': name, 'label': label, 'widget': 'list', 'collapsed': True, 'summary': '{{fields.' + summary_key + '}}',
            'fields': [field_for(k, sample[k]) for k in keys]}


def page_fields(data):
    fields = []
    for sec, val in data.items():
        if sec == 'data':
            fields.append({'name': 'data', 'label': 'Lists (cards, stages, FAQs…)', 'widget': 'object', 'collapsed': True,
                           'fields': [list_field(k, v) if isinstance(v, list) else field_for(k, v) for k, v in val.items()]})
        elif isinstance(val, dict) and all(isinstance(x, str) for x in val.values()):
            fields.append({'name': sec, 'label': 'Section · ' + human(sec), 'widget': 'object', 'collapsed': True,
                           'fields': [field_for(k, v, label=short(v)) for k, v in val.items()]})
        else:
            fields.append(field_for(sec, val))
    return fields


def build():
    files = []
    for key, label in PAGES:
        data = json.load(open(f'{SITE}/content/{key}.json'))
        files.append({'name': key, 'label': label, 'file': f'content/{key}.json', 'fields': page_fields(data)})
    site = []
    for key, label in SITE_FILES:
        data = json.load(open(f'{SITE}/content/{key}.json'))
        if key == 'seo':
            fields = [{'name': 'siteName', 'label': 'Site name', 'widget': 'string'},
                      {'name': 'pages', 'label': 'Pages', 'widget': 'object', 'fields': [
                          {'name': p, 'label': human(p), 'widget': 'object', 'collapsed': True, 'fields': [
                              {'name': 'title', 'label': 'Browser tab title', 'widget': 'string'},
                              {'name': 'description', 'label': 'Search engine description', 'widget': 'text'}]}
                          for p in data['pages']]}]
        else:
            fields = page_fields(data)
        site.append({'name': key, 'label': label, 'file': f'content/{key}.json', 'fields': fields})
    config = {
        'backend': {'name': 'git-gateway', 'branch': 'main'},
        'publish_mode': 'editorial_workflow',
        'media_folder': 'public/images/uploads',
        'public_folder': '/images/uploads',
        'site_url': 'https://REPLACE-WITH-YOUR-SITE.netlify.app',
        'collections': [
            {'name': 'pages', 'label': 'Pages', 'editor': {'preview': False}, 'files': files},
            {'name': 'site', 'label': 'Site-wide', 'editor': {'preview': False}, 'files': site},
        ],
    }
    head = ('# Decap CMS config for the Sensegrass website. Generated by tools/build_cms.py from content/*.json.\n'
            '# Editors sign in at /admin (Netlify Identity + Git Gateway). JSON is valid YAML.\n')
    open(f'{SITE}/public/admin/config.yml', 'w').write(head + json.dumps(config, indent=2, ensure_ascii=False) + '\n')
    n = sum(1 for _ in re.finditer(r'"widget": "(string|text)"', json.dumps(config)))
    print('text fields in editor:', n)


if __name__ == '__main__':
    import os
    os.makedirs(f'{SITE}/public/admin', exist_ok=True)
    build()
