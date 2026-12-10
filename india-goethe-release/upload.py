from pathlib import Path
from zipfile import ZipFile
import ftplib,hashlib,io,os,re
sha=lambda b:hashlib.sha256(b).hexdigest()
p=Path('india-goethe-release');blob=b''.join(f.read_bytes() for f in sorted(p.glob('payload.*'))); assert sha(blob)==(p/'zip.sha').read_text().strip()
with ZipFile(io.BytesIO(blob)) as z: files={n:z.read(n) for n in z.namelist()}
old={'blog/index.html':'00d1e681ae732dad2775a5cda699703f2c6f93061aad3839f2f174f66314ff83','blog/goethe-testdaf-telc-german-exam-guide/index.html':'ca7eab3836e8363917e75bf09e459cfcb1239debb893212584c20c0073991bfb','sitemap.xml':'8339a4961d7b81b28a6550451dd2f5853c3e9ec77d2785c8575d878e94411af7'}
new='blog/india-china-trade-business-chinese/index.html';images={'images/goethe-german-exams-cover.webp','images/india-china-business-chinese-cover.webp'}; assets=files.keys()-old.keys()-{new}-images;assert old.keys()|{new}|images<=files.keys() and all(re.fullmatch(r'assets/[\w.-]+\.(js|css)',n) for n in assets)
if os.getenv('DRY_RUN'):print(len(files),'validated paths');raise SystemExit
with ftplib.FTP(os.environ['FTP_SERVER'],timeout=35) as ftp:
 ftp.login(os.environ['FTP_USERNAME'],os.environ['FTP_PASSWORD']);ftp.cwd('/public_html')
 def read(n):
  b=io.BytesIO();ftp.retrbinary('RETR '+n,b.write);return b.getvalue()
 def upload(n):
  ftp.storbinary('STOR '+n,io.BytesIO(files[n]));assert read(n)==files[n],n
 for n,h in old.items():assert sha(read(n))==h,f'Live baseline changed: {n}'
 entry=b'  <url>\n    <loc>https://www.langmainternational.com/blog/india-china-trade-business-chinese/</loc>\n  </url>\n';assert files['sitemap.xml'].count(entry)==1 and files['sitemap.xml'].replace(entry,b'')==read('sitemap.xml')
 redirects=sha(read('.htaccess')); pending=[]
 for n in sorted(assets|images|{new}):
  try: existing=read(n)
  except ftplib.error_perm as e:
   if not str(e).startswith('550'):raise
   pending.append(n)
  else:assert existing==files[n],f'Existing file differs: {n}'
 if new in pending:
  directory=new.rsplit('/',1)[0]
  try:ftp.mkd(directory)
  except ftplib.error_perm:
   ftp.cwd(directory);ftp.cwd('/public_html')
 for n in pending:
  if n!=new:upload(n)
 if new in pending:upload(new)
 for n in old:upload(n)
 assert sha(read('.htaccess'))==redirects
 print('Verified changed blog pages, banner assets and one sitemap addition; redirect rules unchanged.')
