# Make stand-alone copies of the site pages for the Claude preview links (no site header, no doctype wrapper)
import re,sys
K='/home/indran/Jarvis/Personal/Ktn/kitchen/'
for src,dst in [('3d.html','art-3d.html'),('index.html','art-plan.html')]:
    s=open(K+src).read()
    head=s[s.index('<head>')+6:s.index('</head>')]
    body=s[s.index('<body>')+6:s.rindex('</body>')]
    head=re.sub(r'<meta charset="utf-8">\n|<meta name="viewport"[^>]*>\n|<link rel="stylesheet" href="\.\./assets/site\.css">\n','',head)
    body=re.sub(r'<div class="site-header">.*?\n</div>\n','',body,count=1,flags=re.S)
    open('/home/indran/Jarvis/Personal/Ktn/tools/'+dst,'w').write(head.strip()+'\n'+body.strip()+'\n')
    print(dst, 'site-header' in body, len(head+body))
