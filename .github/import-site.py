import urllib.request,pathlib,hashlib,json,concurrent.futures,time,random
manifest=json.loads(pathlib.Path('.github/site-manifest.json').read_text())

def download(entry):
 for attempt in range(10):
  try:
   req=urllib.request.Request('https://lazy-boats-float-qdgr.loca.lt/'+entry['path']+'?v='+str(random.randrange(100000000)),headers={'bypass-tunnel-reminder':'true','User-Agent':'Afterform-import'})
   with urllib.request.urlopen(req,timeout=180) as r:data=r.read()
   assert hashlib.sha256(data).hexdigest()==entry['sha256']
   path=pathlib.Path(entry['path'])
   assert not path.is_absolute() and '..' not in path.parts
   path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(data)
   print('Verified',path,flush=True);return
  except Exception:
   if attempt==9:raise
   time.sleep(3+attempt)
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:list(pool.map(download,manifest))

