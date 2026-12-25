from pathlib import Path
import re,json,subprocess,base64,zipfile,hashlib
P=Path('dist')
def read(k,fields,n,offset=0):
 arr=[]
 for i,line in enumerate(Path('materials/'+k+'.txt').read_text().splitlines()):
  row=line.split('|')
  assert len(row)==len(fields.split()),(k,i)
  x=dict(zip(fields.split(),row))
  x['id']=dict(topics='t',models='m',mcq='q',frq='f',plus='q',extended='f',sets='s')[k]+str(offset+i+1)
  if k in ('mcq','plus'):assert x['key'] in 'ABCD' and len(set(x[a] for a in 'ABCD'))==4
  arr.append(x)
 assert len(arr)==n
 return arr
data=dict(topics=read('topics','ref name en idea math use note',43),models=read('models','ref name en idea ask a b c note',24),mcq=read('mcq','ref type ask hint A B C D key explain',32),frq=read('frq','ref type name ask a b c sa sb sc quote rubric',8))
extra=read('plus','ref type name set ask hint A B C D key explain',68,32)
more=read('extended','ref type name ask a b c sa sb sc quote rubric',8,8)
data['sets']=read('sets','slug name stem',10)
for q in extra:
 q['explain'],q['pitfall']=q['explain'].split('~')
 assert not q['set'] or any(q['set']==h['slug'] for h in data['sets'])
for s in data['sets']:
 members=[int(q['id'][1:]) for q in extra if q['set']==s['slug']]
 assert len(members) in (2,3) and members==list(range(members[0],members[-1]+1))
for q in extra+more:q['edition']='2027.2'
data['mcq'].extend(extra)
data['frq'].extend(more)
refs=[f'{i}.{j+1}' for i,n in enumerate([5,9,5,4,6,6,4,4],1) for j in range(n)]
assert refs==[t['ref'] for t in data['topics']]
assert set(refs)=={q['ref'] for q in data['mcq']}
assert all(len([q for q in data['frq'] if q['type']==t])==4 for t in ['TBR','QQT','MR','ED'])
assert [sum(int(q['ref'][0])==u for q in data['mcq']) for u in range(1,9)]==[12,18,18,12,12,8,8,12]
# Student questions are separate files. IDs stay stable when a new file is added.
used={q['id'] for q in data['mcq']+data['frq']}
for path in sorted(Path('questions').glob('*.json')):
 q=json.loads(path.read_text(encoding='utf-8-sig'))
 is_mc=path.stem.startswith('q')
 fields=('id ref type name ask hint A B C D key explain pitfall' if is_mc else 'id ref type name ask a b c sa sb sc quote rubric').split()
 assert set(q)==set(fields), (path,'check fields',set(q)^set(fields))
 assert all(isinstance(x,str) and x.strip() and not re.search(r'[<>]',x) for x in q.values()),path
 assert q['id']==path.stem and re.fullmatch('[qf][1-9][0-9]{0,5}',q['id']) and q['id'] not in used,path
 assert q['ref'] in refs,path
 if is_mc:
  assert q['type'] in ['概念辨析','图像分析','比例推理','数值计算'],path
  assert q['key'] in list('ABCD') and len({q[a].strip() for a in 'ABCD'})==4,path
 else:
  assert q['type'] in ['ED','MR','TBR','QQT'],path
 used.add(q['id'])
 q['edition']='2027.2'
 data['mcq' if is_mc else 'frq'].append(q)

# English overrides share question IDs, prompts, options, keys and formula fields.
ui=json.loads(Path('materials/ui.en.json').read_text())
translations=json.loads(Path('materials/en.json').read_text())
english={}
for group,rows in data.items():
 english[group]=[]
 for original in rows:
  x=original.copy()
  if 'en' in x:
   x['name']=x['en']
   x['en']=''
  if group=='mcq':x['type']=ui[x['type']]
  override=translations.get(x['id'],{})
  assert set(override)<=set('name idea use note ask a b c hint explain pitfall sa sb sc rubric'.split())
  assert not any(re.search('[<>]',s) for s in override.values())
  x.update(override)
  assert not re.search('[一-龥]', ''.join(x.values())), ('Add English fields to materials/en.json',x['id'])
  if group=='frq':assert len(x['rubric'].split('/'))==len(original['rubric'].split('/')),x['id']
  english[group].append(x)

eq={}
for a in [*data.values(),*english.values()]:
 for x in a:
  assert x.get('slug') or x['ref'] in refs
  for v in x.values():
   assert v.count('$')%2==0
   for k in re.findall(r'\$(.*?)\$',v):eq[k]=None
r=subprocess.run(['pandoc','-f','markdown','-t','html','--mathml','--wrap=none'],capture_output=True,text=True,check=True,input='\n\n'.join('$'+k+'$' for k in eq))
assert not r.stderr,r.stderr
m=re.findall(r'<semantics>(.*?)<annotation',r.stdout)
assert len(m)==len(eq)
from edition.tools.radicals import equations
eq=equations(dict(zip(eq,m)))
for group in [*data.values(),*english.values()]:
 for x in group:
  for k,v in x.items():x[k]=re.sub(r'\$(.*?)\$',lambda z:eq[z[1]],v)
def packed(obj):return json.dumps(obj,ensure_ascii=False,separators=(',',':'))
paths=json.loads(Path('materials/levels.json').read_text())
assert len(paths['data'])==len(refs)
for row in paths['data']:
 assert len(row)==11 and len(row[10])==4 and row[7][0] in paths['refs'] and row[7][2]>0
 assert 1<=int(row[0])<=24 and float(row[4])!=0
(P/'data.js').write_text(Path('materials/language.js').read_text()+'\nconst BANK=isEnglish?'+packed(english)+':'+packed(data)+';\nconst paths='+packed(paths)+';\n'+Path('materials/levels.js').read_text())
print(len(refs),'topics',len(eq),'expressions',sum(len(x) for x in data.values()),'records')
if not (P/'app.js').exists() or not (P/'lab.js').exists():quit()
def uri(p):
 t={'.webp':'image/webp','.svg':'image/svg+xml','.otf':'font/otf','.woff2':'font/woff2'}[p.suffix]
 return 'data:'+t+';base64,'+base64.b64encode(p.read_bytes()).decode()
assets={str(p.relative_to(P)):uri(p) for s in ['art','fonts'] for p in (P/s).glob('*') if p.suffix in ['.svg','.webp','.otf','.woff2']}
html=Path('materials/index.html').read_text().replace('{{COUNT}} 道原创训练题',str(len(data['mcq'])+len(data['frq']))+' 道原创训练题')
# Keep the standalone classic download self-contained, including radical fonts.
katex=Path('edition/node_modules/katex')
katex_css=(katex/'dist/katex.min.css').read_text()
katex_css=re.sub(r'url\(fonts/([^)]+\.woff2)\)',lambda match:'url('+uri(katex/'dist/fonts'/match[1])+')',katex_css)
html=html.replace('</head>','<style>'+katex_css+'</style></head>')
# Stamp all linked code, question data, and the ZIP together. Use one digest per release.
# Localize static labels before execution, including SVG text and accessible names.
pattern=re.compile('|'.join(map(re.escape,sorted(ui,key=len,reverse=True))))
def bilingual(target,names):
 zh='\n'.join((P/(name+'.js')).read_text() for name in names)
 en=pattern.sub(lambda match:ui[match[0]],zh)
 assert not re.search('[一-龥]',en), 'Missing English UI label'
 if target=='runtime.js':
  dashboard=Path('materials/dashboard.js').read_text()
  assert zh.count('/*STUDY*/')==1
  zh=zh.replace('/*STUDY*/',dashboard)
  en=en.replace('/*STUDY*/',dashboard)
 (P/target).write_text('if(isEnglish){(()=>{\n'+en+'\n})();}else{(()=>{\n'+zh+'\n})();}')
bilingual('runtime.js',['lab','app'])
bilingual('refresh.js',['updates'])
files=['styles.css','icons.js','data.js','runtime.js','refresh.js']
version=hashlib.sha256(html.encode()+b''.join((P/name).read_bytes() for name in files)).hexdigest()[:16]
online=html.replace('<html lang="zh-CN">','<html lang="zh-CN" data-release="'+version+'">')
online=online.replace('</body>', '<script src="refresh.js"></script></body>')
for name in files: online=online.replace('"'+name+'"','"'+name+'?v='+version+'"')
(P/'index.html').write_text(online)
(P/'release.json').write_text(json.dumps({'release':version,'mcq':len(data['mcq']),'frq':len(data['frq'])}))
print("Release",version)
html=re.sub(r'<link rel="preload".*?>','',html)
css=(P/'styles.css').read_text()
for k,v in assets.items():
 css=css.replace('url('+k+')','url('+v+')')
 html=html.replace('href="'+k+'"','href="'+v+'"')
html=html.replace('<link rel="stylesheet" href="styles.css">','<style>'+css+'</style>')
html=html.replace('<body>','<body><script>const embedded='+json.dumps({k:v for k,v in assets.items() if k.startswith('art/')})+';</script>')
for script in ['icons','data','runtime']:
 html=html.replace(f'<script src="{script}.js"></script>','<script>'+(P/(script+'.js')).read_text()+'</script>')
assert '<script src=' not in html
with zipfile.ZipFile(P/'AP_Physics_1_2027.zip','w',compression=zipfile.ZIP_DEFLATED,compresslevel=8) as z:
 z.write(katex/'LICENSE','licenses/katex.txt')
 z.write(P/'AP_Physics_1_Bilingual_Reference.pdf','AP_Physics_1_Bilingual_Reference.pdf')
 z.writestr('AP_Physics_1_Henry_Huang.html',html)
 for p in (P/'fonts').glob('*.txt'):z.write(p,'licenses/'+p.name)
print('Student download ready.')


# Preserve original exercises, routes and student history alongside the new edition.
import os, shutil, sys
classic=P/'classic'
classic.mkdir(exist_ok=True)
for name in ('art','fonts'):
 shutil.copytree(P/name,classic/name,dirs_exist_ok=True)
for name in [*files,'index.html','release.json','AP_Physics_1_2027.zip','AP_Physics_1_Bilingual_Reference.pdf']:
 shutil.copyfile(P/name,classic/name)
old=classic/'index.html'
old.write_text(old.read_text().replace('<main class="shell"', '<div class="shell" style="padding-top:12px"><a href="../" class="btn quiet">← AP Physics 1 · V3.0</a></div><main class="shell"'))
# Integrate reading content with the current practice edition, without replacing
# its entry points, question IDs or student-storage implementation.
reader=Path('revision-notes')
source=(reader/'book-data.js').read_text()
assert source.startswith('export const chapters = ')
pages=source.split(';\nexport const pages = ',1)[0].removeprefix('export const chapters = ')
pages=subprocess.run(['node','edition/tools/revision_math.cjs'],input=pages,text=True,stdout=subprocess.PIPE,check=True).stdout
pages=pages.replace('revision-figures/','revision-notes/revision-figures/').replace('assets/','revision-notes/assets/')
if (P/'revision-notes').exists(): shutil.rmtree(P/'revision-notes')
shutil.copytree(reader,P/'revision-notes',ignore=lambda folder,names:{'book-data.js'} if Path(folder)==reader else set())
(P/'revision-notes/data.js').write_text('window.REVISION_CHAPTERS = '+pages+';\n')
subprocess.run([sys.executable,'build.py'],cwd='edition',check=True)

# Online-only write endpoint. Keep the offline ZIP free of server dependencies.
for filename in ('api/final-score.js','package.json','package-lock.json'):
 if os.environ.get('AP1_STUDENT_SITE') == '1':
  (P/filename).unlink(missing_ok=True)
 else:
  (P/filename).parent.mkdir(parents=True,exist_ok=True)
  shutil.copyfile(Path('score-service')/filename,P/filename)

# Optional sidecars for hosts that support precompressed static assets.
import gzip
for sidecar in P.rglob("*.gz"):
 if sidecar.name.endswith((".js.gz",".html.gz")) and not sidecar.with_suffix("").exists():
  sidecar.unlink()
for source in P.rglob("*"):
 if source.suffix in (".js", ".html") and source.is_file():
  sidecar=source.with_name(source.name+".gz")
  if source.stat().st_size >= 64*1024:
   sidecar.write_bytes(gzip.compress(source.read_bytes(),compresslevel=6,mtime=0))
  else:
   sidecar.unlink(missing_ok=True)
