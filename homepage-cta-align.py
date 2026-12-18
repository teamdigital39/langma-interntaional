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

style=b'<style id="langma-ecosystem-alignment">.langma-home #ecosystem .card__body > p{padding-bottom:16px;}\n.langma-home #ecosystem .ecosystem-cta{margin-top:auto;width:100%;min-height:68px;max-width:100%;white-space:normal;text-align:center;justify-content:center;}</style>\\n'
expected='cc96437e31d49a832b3ec108340637e6fc13cdb5f75d73f61a0ee33d603869d1'
def transform(raw):
 assert hashlib.sha256(clean(raw)).hexdigest()==expected,'Homepage baseline changed; no upload'
 assert raw.count(b'ecosystem-cta" href=')==8 and raw.count(b'</head>')==1 and style not in raw
 return raw.replace(b'</head>',style+b'</head>',1)
if len(sys.argv)>1:
 raw=Path(sys.argv[1]).read_bytes(); out=transform(raw); assert out.replace(style,b'',1)==raw;Path(sys.argv[2]).write_bytes(out);raise SystemExit
with ftplib.FTP_TLS(os.environ['FTP_SERVER'],timeout=35) as ftp:
 ftp.login(os.environ['FTP_USERNAME'],os.environ['FTP_PASSWORD']);ftp.prot_p();ftp.cwd('/public_html')
 def read(name):
  buf=io.BytesIO();ftp.retrbinary('RETR '+name,buf.write);return buf.getvalue()
 def write(data):ftp.storbinary('STOR index.html',io.BytesIO(data))
 names=('multilanguage/index.html','yoga-wellness/index.html','sitemap.xml','.htaccess')
 guard={n:hashlib.sha256(read(n)).digest() for n in names};old=read('index.html');new=transform(old)
 assert read('index.html')==old
 try:
  write(new);assert read('index.html')==new
  assert all(hashlib.sha256(read(n)).digest()==h for n,h in guard.items())
 except Exception:
  write(old);assert read('index.html')==old;print('Homepage restored');raise
 print('Homepage CSS only; both landing pages, sitemap and redirects are unchanged.')
