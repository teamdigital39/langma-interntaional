from pathlib import Path
import re,json,zipfile,hashlib,sys,io,os,ftplib,xml.etree.ElementTree as ET
p=Path(__file__).resolve().parent
q=json.loads((p/'policy.json').read_text()); sha=lambda b:hashlib.sha256(b).hexdigest()
with zipfile.ZipFile(p/'payload.zip') as z:
 assert sorted(z.namelist())==q['paths']; files={n:z.read(n) for n in z.namelist()}
assert all(sha(v)==q['sha'][n] for n,v in files.items())
home='index.html'; multi='multilanguage/index.html'; yoga='yoga-wellness/index.html'; sm='sitemap.xml'
assets={n:v for n,v in files.items() if n not in (home,multi,yoga,sm)}
assert all(re.fullmatch(r'assets/[\w.-]+\.(js|css)|images/(?:Global Business Services|Yoga-Centric Wellness Immersion Program(?:-480)?)\.webp',n) for n in assets)
loc=lambda b:[e.text for e in ET.fromstring(b).findall('.//{*}loc')]
clean=lambda b: re.sub(rb'<script[^>]*src=["\']https://static\.cloudflareinsights\.com/[^<]*</script>[\r\n]*',b'',b)
def decode_email(raw):
 data=bytes.fromhex(raw.decode());return bytes(x^data[0] for x in data[1:])
base_clean=clean
def clean(b):
 b=base_clean(b)
 b=re.sub(rb'<script data-cfasync="false" src="/cdn-cgi/scripts/[^"/]+/cloudflare-static/email-decode\.min\.js"></script>',b'',b)
 b=re.sub(rb'/cdn-cgi/l/email-protection#([0-9a-f]+)',lambda m:b'mailto:'+decode_email(m[1]),b)
 return re.sub(rb'<span class="__cf_email__" data-cfemail="([0-9a-f]+)">\[email&#160;protected\]</span>',lambda m:decode_email(m[1]),b)
assert len(set(loc(files[sm])))==400
ctas=re.findall(rb'<article\b[^>]*class="[^\"]*card--photo[^\"]*"[^>]*>.*?<h3>(.*?)</h3>.*?(<a class="btn btn--sm ecosystem-cta"[^>]+>.*?</a>).*?</article>',files[home],re.S)
assert len(ctas)==8 and len(dict(ctas))==8 and b'href="/yoga-wellness/"' in ctas[-1][1]
entry=lambda b: re.findall(rb'<script type="module"[^>]+src="(/assets/index-[^\"]+\.js)"',b)
old=b'/assets/index-DkRaXgIC.js'; new,=entry(files[home]); assert all(entry(files[n])==[new] for n in (multi,yoga)) and new[1:].decode() in assets

def transform(n,b):
 assert sha(clean(b))==q['baseline'][n],f'Origin HTML changed: {n}'
 assert entry(b)==[old]
 def tags(x):
  return re.findall(rb'<meta[^>]+name="google-site-verification"[^>]+>',x)
 out=b.replace(old,new,1)
 if n==home:
  for title,cta in ctas:
   pat=rb'(<h3>'+re.escape(title)+rb'</h3><p>[^<]*</p>)(</div></article>)'
   out,count=re.subn(pat,lambda m:m[1]+cta+m[2],out); assert count==1,title
  assert out.count(b'ecosystem-cta" href=')==8
 else:
  regexes=[rb'<title>[^<]*</title>']+[rb'<meta\s+(?:name|property)="'+x+rb'"[^>]*>' for x in (b'description',b'og:title',b'og:description',b'twitter:title',b'twitter:description')]
  for rex in regexes:
   match,=re.findall(rex,files[multi]);out,count=re.subn(rex,lambda _:match,out);assert count==1,rex
 assert tags(out)==tags(b) and len(tags(out))==1
 return out
if len(sys.argv)>1 and sys.argv[1]=='test':
 base=Path(sys.argv[2]); dest=Path(sys.argv[3]); dest.mkdir(exist_ok=True)
 for n,source in ((home,'home.live'),(multi,'multi.live')):
  f=dest/n;f.parent.mkdir(exist_ok=True,parents=True);f.write_bytes(transform(n,clean((base/source).read_bytes())))
 for n in (yoga,sm):
  f=dest/n;f.parent.mkdir(exist_ok=True,parents=True);f.write_bytes(files[n])
 print('Exact origin transformations, matching verification tag, eight CTAs and 400-entry sitemap passed.');raise SystemExit
with ftplib.FTP_TLS(os.environ['FTP_SERVER'],timeout=35) as ftp:
 ftp.login(os.environ['FTP_USERNAME'],os.environ['FTP_PASSWORD']);ftp.prot_p();ftp.cwd('/public_html')
 def read(n):
  b=io.BytesIO();ftp.retrbinary('RETR '+n,b.write);return b.getvalue()
 def maybe(n):
  try:return read(n)
  except ftplib.error_perm as e:
   if not str(e).startswith('550'):raise
   return None
 def put(n,b):
  ftp.storbinary('STOR '+n,io.BytesIO(b));assert read(n)==b,n
 original={n:read(n) for n in (home,multi,sm)};original[yoga]=maybe(yoga);assert original[yoga] is None,'Yoga URL now occupied'
 assert sha(original[sm])==q['sitemap_baseline']; assert loc(files[sm])==loc(original[sm])+['https://www.langmainternational.com/yoga-wellness/']
 guard={n:sha(read(n)) for n in ('.htaccess','robots.txt','payment/index.html')}
 planned={yoga:files[yoga],multi:transform(multi,original[multi]),home:transform(home,original[home]),sm:files[sm]}
 pending=[]
 for n,v in assets.items():
  old_asset=maybe(n)
  if old_asset is None:pending.append(n)
  else:assert old_asset==v,f'Existing immutable file differs: {n}'
 print(f'Preflight passed; {len(pending)} assets, two existing pages, one new page and one sitemap.',flush=True)
 for n in pending:put(n,assets[n])
 try:ftp.mkd('yoga-wellness')
 except ftplib.error_perm:ftp.cwd('yoga-wellness');ftp.cwd('/public_html')
 applied=[]
 try:
  for n,v in planned.items():
   assert maybe(n)==original[n],f'Baseline changed mid-release: {n}'
   applied.append(n);put(n,v)
  assert all(sha(read(n))==digest for n,digest in guard.items())
 except BaseException:
  for n in reversed(applied):
   if original[n] is None:
    if maybe(n) is not None:ftp.delete(n)
   else:put(n,original[n])
  raise
 print('Targeted upload verified. Redirects, crawler rules and payment page unchanged.',flush=True)
