import urllib.request,pathlib,hashlib,json,concurrent.futures,time,random
manifest=json.loads(pathlib.Path('.github/site-manifest.json').read_text())
parts={p['path']:p for f in manifest for p in f['parts']}
cache=pathlib.Path('/tmp/afterform');cache.mkdir(exist_ok=True)
def get(part):
 for attempt in range(14):
  try:
   url='https://yellow-ghosts-invite-9xdg.loca.lt/'+part['path']+'?v='+str(random.randrange(1000000000))
   req=urllib.request.Request(url,headers={'bypass-tunnel-reminder':'true','User-Agent':'Afterform-GitHub-Import'})
   with urllib.request.urlopen(req,timeout=180) as r:data=r.read()
   assert hashlib.sha256(data).hexdigest()==part['sha256']
   (cache/part['sha256']).write_bytes(data)
   print('Verified part',part['sha256'][:12],flush=True);return
  except Exception as e:
   print('Retry',part['sha256'][:8],attempt,str(e),flush=True)
   if attempt==13:raise
   time.sleep(min(25,3+attempt*2))
with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:list(pool.map(get,parts.values()))
for entry in manifest:
 path=pathlib.Path(entry['path'])
 assert not path.is_absolute() and '..' not in path.parts
 data=b''.join((cache[p['sha256']]).read_bytes() for p in entry['parts'])
 assert hashlib.sha256(data).hexdigest()==entry['sha256']
 path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(data);print('Verified file',path,len(data),flush=True)
