# 1) readme context -> html sections; 2) render; 3) html tables -> readme; 4) pdf
import re,html,subprocess,sys
K='/home/indran/Jarvis/Personal/Ktn/'
r=open(K+'readme.md').read()
def sect(start,end):
    a=r.index(start); b=r.index(end,a+1); return r[a+len(start):b].strip()
def inline(t):
    t=html.escape(t); t=re.sub(r'\*\*(.+?)\*\*',r'<b>\1</b>',t); t=re.sub(r'`(.+?)`',r'<code>\1</code>',t); t=re.sub(r'\*(.+?)\*',r'<i>\1</i>',t); return t
def md2html(md):
    out=[]; L=md.splitlines(); i=0
    while i<len(L):
        l=L[i]
        if not l.strip() or l.strip()=='---': i+=1; continue
        if l.startswith('### '): out.append(f'<h3 class="sub">{inline(l[4:])}</h3>'); i+=1; continue
        if l.startswith('|'):
            rows=[]
            while i<len(L) and L[i].startswith('|'): rows.append([c.strip() for c in L[i].strip().strip('|').split('|')]); i+=1
            out.append('<div class="tbl"><table><thead><tr>'+''.join(f'<th>{inline(c)}</th>' for c in rows[0])+'</tr></thead><tbody>'+''.join('<tr>'+''.join(f'<td>{inline(c)}</td>' for c in rw)+'</tr>' for rw in rows[2:])+'</tbody></table></div>'); continue
        if re.match(r'^(\s*)(- |\d+\. )',l):
            tag='ol' if l.strip()[0].isdigit() else 'ul'; items=[]
            while i<len(L) and re.match(r'^(\s*)(- |\d+\. )',L[i]):
                ln=L[i]; items.append((len(ln)-len(ln.lstrip()),re.sub(r'^\s*(- |\d+\. )','',ln))); i+=1
            h=f'<{tag} class="verify">'; k=0
            while k<len(items):
                ind,txt=items[k]; sub=[]; k+=1
                while k<len(items) and items[k][0]>ind: sub.append(items[k][1]); k+=1
                h+='<li>'+inline(txt)+(('<ul>'+''.join(f'<li>{inline(x)}</li>' for x in sub)+'</ul>') if sub else '')+'</li>'
            out.append(h+f'</{tag}>'); continue
        out.append(f'<p class="note">{inline(l)}</p>'); i+=1
    return '\n'.join(out)
secs=f'''  <section class="sheet" id="context">
    <div class="sheet-head"><h2>Project context</h2><span class="tag">Read first · scope, rules, codes</span></div>
    {md2html(re.sub(r'^- \*\*Budget:\*\*.*\n', '', sect('## Project context','## Host and share'), flags=re.M))}
  </section>

  <section class="sheet">
    <div class="sheet-head"><h2>Key geometry decisions</h2><span class="tag">Why each main size is what it is</span></div>
    {md2html(sect('## Key geometry decisions','## Decision log'))}
  </section>

  <section class="sheet">
    <div class="sheet-head"><h2>Decision log</h2><span class="tag">How the plan got here</span></div>
    {md2html(re.sub(r'^16\. Budget fixed:.*\n', '16. Budget set for the cabinet work, with stone and appliances separate.\n', sect('## Decision log','## Handle-free system'), flags=re.M))}
  </section>

'''
s=open(K+'kitchen/index.html').read()
m=re.search(r'  <section class="sheet" id="context">.*?<h2>Decision log</h2>.*?</section>\n\n',s,re.S)
s=s.replace(m.group(0),secs)
open(K+'kitchen/index.html','w').write(s)

d=subprocess.run(['chromium','--headless=new','--no-sandbox','--disable-gpu','--dump-dom','file://'+K+'kitchen/index.html'],capture_output=True,text=True,timeout=90).stdout
cell=lambda c: html.unescape(re.sub(r'<[^>]+>','',c)).strip().replace('|','/')
def table(tid):
    m=re.search(r'<table id="%s">(.*?)</table>'%tid,d,re.S).group(1); out=[];hdr=None
    for x in re.findall(r'<tr([^>]*)>(.*?)</tr>',m,re.S):
        cells=[cell(c) for c in re.findall(r'<t[dh][^>]*>(.*?)</t[dh]>',x[1],re.S)]
        if 'grp' in x[0]: out.append(('grp',cells[0]))
        elif hdr is None: hdr=cells
        else: out.append(('row',cells))
    return hdr,out
def md(tid,grouped=False):
    hdr,rows=table(tid); o=[]; head='| '+' | '.join(hdr)+' |\n|'+'---|'*len(hdr)
    if not grouped: return '\n'.join([head]+['| '+' | '.join(c)+' |' for k,c in rows])
    first=True
    for k,c in rows:
        if k=='grp': o.append(('' if first else '\n')+'#### '+c+'\n\n'+head); first=False
        else: o.append('| '+' | '.join(c)+' |')
    return '\n'.join(o)
def items(title):
    i=d.index(title); m=re.search(r'<(ul|ol) class="verify">(.*?)</\1>',d[i:],re.S)
    return [cell(x) for x in re.findall(r'<li>(.*?)</li>',m.group(2),re.S)]
def put(head,start,endmark,body):
    global r
    a=r.index(head); t0=r.index(start,a); t1=r.index(endmark,t0); r=r[:t0]+body+r[t1:]
put('## Shutter schedule','| Code','\n\n---',md('sched'))
put('## WPC construction rules','- ','\n\n## Cabinet cut list','\n'.join('- '+x for x in items('WPC construction rules</h2>')))
put('## Cabinet cut list','#### ','\n\n## Panels',md('cut',True))
put('## Panels, fillers','| Code','\n\n## Board',md('loose'))
put('## Board and hardware','| Item','\n\n## Sink',md('hw'))
open(K+'readme.md','w').write(r)
subprocess.run(['chromium','--headless=new','--no-sandbox','--disable-gpu','--no-pdf-header-footer','--print-to-pdf='+K+'kitchen/kitchen-plan.pdf','file://'+K+'kitchen/index.html'],capture_output=True,timeout=120)
print(subprocess.run(['pdfinfo',K+'kitchen/kitchen-plan.pdf'],capture_output=True,text=True).stdout.split('Pages:')[1].split('\n')[0].strip(),'pages')
