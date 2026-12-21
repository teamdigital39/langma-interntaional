import re,os,io,ftplib,hashlib,sys
from pathlib import Path
clean=lambda b: re.sub(rb'<script[^>]*src=["\']https://static\.cloudflareinsights\.com/[^<]*</script>[\r\n]*',b'',b)
def decode_email(raw):
 data=bytes.fromhex(raw.decode());return bytes(x^data[0] for x in data[1:])
base_clean=clean
def clean(b):
 b=base_clean(b)
 b=re.sub(rb'<script data-cfasync="false" src="/cdn-cgi/scripts/[^"/]+/cloudflare-static/email-decode\.min\.js"></script>',b'',b)
 b=re.sub(rb'/cdn-cgi/l/email-protection#([0-9a-f]+)',lambda m:b'mailto:'+decode_email(m[1]),b)
 return re.sub(rb'<span class="__cf_email__" data-cfemail="([0-9a-f]+)">\[email&#160;protected\]</span>',lambda m:decode_email(m[1]),b)

import zipfile,json,time,socket
sha=lambda b:hashlib.sha256(b).hexdigest()
with zipfile.ZipFile('clarity-popup-footer.zip') as z:
 q=json.loads(z.read('policy.json'));specs=q['html'];checks=q['sha'];assert sorted(z.namelist())==sorted(['policy.json',*checks]);assets={n:z.read(n) for n in checks}
assert len(specs)==374 and all((n=='index.html' or n.endswith('/index.html')) and not any(x in n for x in ('..','\n','\r')) and not n.startswith(('payment/','contact/','apply-now/','thank-you/','checkout/')) for n in specs)
assert all(re.fullmatch(r'assets/[\w.-]+\.(?:js|css)',n) and sha(b)==checks[n] for n,b in assets.items())
for attempt in range(3):
 try:
  ftp=ftplib.FTP_TLS(os.environ['FTP_SERVER'],timeout=30);break
 except (TimeoutError,OSError):
  if attempt==2:raise
  time.sleep(3)
with ftp:
 ftp.login(os.environ['FTP_USERNAME'],os.environ['FTP_PASSWORD']);ftp.prot_p();ftp.cwd('/public_html')
 def read(n):
  b=io.BytesIO();ftp.retrbinary('RETR '+n,b.write);return b.getvalue()
 def write(n,b):
  ftp.storbinary('STOR '+n,io.BytesIO(b));assert read(n)==b,n
 guards={n:sha(read(n)) for n in ('payment/index.html','contact/index.html','apply-now/index.html','thank-you/index.html','robots.txt','sitemap.xml','.htaccess','llms.txt','ai.txt','answer.txt','llms-full.txt')}
 old={};new={}
 for i,(n,(hash_,changes)) in enumerate(specs.items(),1):
  raw=read(n);assert sha(clean(raw))==hash_,'Current page differs from validated baseline: '+n
  old[n]=raw
  for x,y in changes:
   x=x.encode();y=y.encode();assert raw.count(x)==1;raw=raw.replace(x,y,1)
  new[n]=raw
  if i%50==0: print('Preflight HTML:',i,flush=True)
 inventory={x.rsplit('/',1)[-1] for x in ftp.nlst('assets')}
 pending=[]
 for n,b in assets.items():
  if n.rsplit('/',1)[-1] in inventory:assert read(n)==b,'Versioned asset conflict: '+n
  else:pending.append(n)
 print('Preflight complete. New versioned assets:',len(pending),flush=True)
 for n in pending:
  try: existing=read(n)
  except ftplib.error_perm as e:
   if not str(e).startswith('550'):raise
   write(n,assets[n])
  else:assert existing==assets[n],'Concurrent asset conflict: '+n
 changed=[]
 try:
  for i,(n,b) in enumerate(new.items(),1):
   assert read(n)==old[n],'Concurrent change: '+n
   changed.append(n);write(n,b)
   if i%50==0:print('Verified activated pages:',i,flush=True)
  assert all(sha(read(n))==h for n,h in guards.items())
 except Exception:
  for n in reversed(changed):write(n,old[n])
  print('Restored all modified page HTML.',flush=True);raise
 print('All 374 page entries verified; payment, forms, tracking markup and SEO controls unchanged.',flush=True)
