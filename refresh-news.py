from pathlib import Path
import json,re,datetime,urllib.request,urllib.parse,xml.etree.ElementTree as ET
def refresh(xml):
 items=[]
 for item in ET.fromstring(xml).findall('.//item'):
  title=' '.join((item.findtext('title') or '').split())
  if not re.search(r'farm|agri|crop|irrigation|horticultur|foodgrain|paddy|milk|dairy|livestock|fisher|fertili|seed|wheat|kisan|rural|soil',title,re.I):continue
  url=urllib.parse.urlsplit((item.findtext('link') or '').strip())
  if url.netloc not in ['pib.gov.in','www.pib.gov.in']:continue
  items.append(dict(title=title[:180],url=url._replace(scheme='https').geturl()))
 return items[:10]
if __name__=='__main__':
 path=Path(__file__).with_name('briefing.json')
 with urllib.request.urlopen('https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=1',timeout=20) as r:
  entries=refresh(r.read(4000000))
 if entries:
  path.write_text(json.dumps(dict(entries=entries,checked=str(datetime.date.today())),ensure_ascii=False))
 else:print('No matching releases. Existing dated headlines preserved.')
