# junta fuente/*.js y fuente/page.html en public/index.html
import re,os
D=os.path.dirname(os.path.abspath(__file__));F=D+'/fuente/'
h=open(F+'page.html').read();o=open(F+'orden.txt').read().split()
j='\n'.join(open(F+f).read() for f in o)
j=j.replace('/*MAPA*/',open(F+'mapa.js').read()).replace('/*MANOS*/',open(F+'manos.js').read())
T=os.environ.get('PRUEBA')
if not T:j=re.sub(r'window\.__sim=\{.*?\n','',j,count=1).replace('S.fake?S.fake(t,q):','').replace('S.fakeB?S.fakeB():','')
h=re.sub(r'<meta name="claude:search".*?>\n?','',h,count=1).replace('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js','three.min.js')
h=h.replace('</script>\n<script>','</script>\n<script>'+open(F+'conexion.js').read()+'</script>\n<script>',1).replace('/*JS*/',j)
assert T or '__sim=' not in h and 'window.WEB=1' in h
i=h.index('<canvas id="c"')
open(D+('/public/prueba.html' if T else '/public/index.html'),'w').write('<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex,nofollow"><meta name="description" content="Simulador 3D de conducción por Madrid"><meta name="theme-color" content="#0b4da2"><style>[hidden]{display:none!important}body{margin:0}</style>'+h[:i]+'</head><body>'+h[i:]+'</body></html>')
print('ok')
