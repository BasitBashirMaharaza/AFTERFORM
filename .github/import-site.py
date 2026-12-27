import urllib.request,pathlib,hashlib,json,concurrent.futures,time
root=pathlib.Path('.')
manifest=json.loads((root/'.github/site-manifest.json').read_text())
def download(entry):
 path=root/entry['path']
 assert '..' not in path.parts and not pathlib.Path(entry['path']).is_absolute()
 for attempt in range(5):
  try:
   req=urllib.request.Request('https://yellow-ghosts-invite-9xdg.loca.lt/'+entry['path'],headers={'bypass-tunnel-reminder':'true','User-Agent':'Afterform-GitHub-Import'})
   with urllib.request.urlopen(req,timeout=180) as r:data=r.read()
   assert hashlib.sha256(data).hexdigest()==entry['sha256'],entry['path']
   path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(data)
   print('Verified',entry['path'],len(data),flush=True);return
  except Exception:
   if attempt==4:raise
   time.sleep(3+attempt*3)
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:list(pool.map(download,manifest))
print('All files verified')
