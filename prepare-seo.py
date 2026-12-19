"""Run with the HTTPS address of your GitHub Pages site if it changes."""
from pathlib import Path
from urllib.parse import urlsplit
from html import escape,unescape
import re,sys,json
root=Path(__file__).parent
base=sys.argv[1].rstrip('/')+'/'
url=urlsplit(base)
if url.scheme!='https' or not url.hostname or url.query or url.fragment:raise SystemExit('Enter an HTTPS address including the repository path')
links=[]
for file in sorted(root.glob('*.html')):
 text=file.read_text()
 loc=base+('' if file.name=='index.html' else file.name)
 links.append('<url><loc>'+escape(loc)+'</loc></url>')
 text=re.sub('<!--seo-->.*?<!--/seo-->','',text,flags=re.S)
 title=unescape(re.search('<title>(.*?)</title>',text)[1])
 desc=unescape(re.search('<meta name=description content="([^"]*)"',text)[1])
 image=base+'share.jpg'
 alt='Fieldwise by Chinmai Mokida. Explore 106 paths after BSc or MSc Agriculture in India.'
 og={'title':title,'description':desc,'url':loc,'site_name':'Fieldwise','locale':'en_IN','type':'website','image':image,'image:width':'1200','image:height':'630','image:type':'image/jpeg','image:alt':alt}
 tags='<link rel="canonical" href="'+escape(loc)+'">'+''.join(f'<meta property="og:{k}" content="{escape(v)}">' for k,v in og.items())
 tags+=''.join(f'<meta name="twitter:{k}" content="{escape(v)}">' for k,v in {'card':'summary_large_image','title':title,'description':desc,'image':image,'image:alt':alt}.items())
 if file.name=='index.html':
  pattern='<script type="application/ld\\+json">(.*?)</script>'
  schema=json.loads(re.search(pattern,text)[1])
  schema.update(name=title,url=loc,image=image,description=desc)
  for row in schema['mainEntity']['itemListElement']:row['url']=base+row['url'].split('/')[-1]
  text=re.sub(pattern,lambda m:'<script type="application/ld+json">'+json.dumps(schema)+'</script>',text)
 file.write_text(text.replace('</head>','<!--seo-->'+tags+'<!--/seo--></head>'))
(root/'sitemap.xml').write_text('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join(links)+'</urlset>')
print(len(links),'pages ready')
