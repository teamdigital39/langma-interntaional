from pathlib import Path, PurePosixPath
from zipfile import ZipFile
import hashlib, io, os, ftplib, re
sha=lambda b:hashlib.sha256(b).hexdigest()
p=Path('heading-once'); blob=(p/'pages.zip').read_bytes()
assert sha(blob)=='df872903d48dd59da9726e9cb4896002dab56278bd61a642ec4b9f4d13c06a9b'
with ZipFile(io.BytesIO(blob)) as z: files={n:z.read(n) for n in z.namelist() if not n.endswith('/')}
base=dict(x.split() for x in (p/'baseline.txt').read_text().splitlines()); assert len(base)==11
assert all(re.fullmatch(r'[a-z-]+/index\.html',n) for n in base)
assets=sorted(files.keys()-base.keys()); assert len(files)==11 and base.keys()<=files.keys() and all(re.fullmatch(r'assets/[\w.-]+\.js',n) for n in assets)
if os.environ.get('DRY_RUN')=='1': print('11 validated paths'); raise SystemExit(0)
with ftplib.FTP(os.environ['FTP_SERVER'],timeout=35) as ftp:
 ftp.login(os.environ['FTP_USERNAME'],os.environ['FTP_PASSWORD']);ftp.cwd('/public_html')
 def read(n):
  buf=io.BytesIO();ftp.retrbinary('RETR '+n,buf.write);return buf.getvalue()
 sitemap=sha(read('sitemap.xml'));assert sitemap=='8339a4961d7b81b28a6550451dd2f5853c3e9ec77d2785c8575d878e94411af7','Sitemap baseline changed'
 redirects=sha(read('.htaccess'))
 for n,h in base.items(): assert sha(read(n))==h,f'Unexpected production HTML: {n}'
 for n in assets+sorted(base):
  ftp.storbinary('STOR '+n,io.BytesIO(files[n])); assert sha(read(n))==sha(files[n]),n
 assert sitemap==sha(read('sitemap.xml')) and redirects==sha(read('.htaccess'))
 print('Uploaded and verified exactly 11 files; sitemap and redirect rules unchanged.')
