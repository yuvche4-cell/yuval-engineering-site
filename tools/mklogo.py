# Builds the approved YUVAL ENGINEERING logo as standalone SVG files (needs /tmp/gen glyphs.py + fonts).
import sys,re; sys.path.insert(0,'/tmp/gen')
import glyphs as g
from logo import icon,T,WG,SH
OUT=sys.argv[1]
def inner(s):
    m=re.match(r'<svg viewBox="([^"]+)" width="([\d.]+)" height="([\d.]+)"[^>]*>(.*)</svg>',s,re.S)
    return m.group(1),float(m.group(2)),float(m.group(3)),m.group(4)
def lock(mode,fs=100):
    c="#fff" if mode=="dark" else "#1C2B3D"
    ih=fs*2.12; iw=ih*80/89
    iv,_,_,ib=inner(icon(mode,ih))
    yv,yw,yh,yb=inner(g.svg("YUVAL",fs,c,T,w=WG,nudge={3:SH})[0])
    ev,ew,eh,eb=inner(g.svg("ENGINEERING",fs,c,T,w=WG)[0])
    wh=yh+fs*.40+eh; H=max(ih,wh); gap=fs*.42; W=iw+gap+max(yw,ew)
    iy=(H-ih)/2-.03*ih; wy=(H-wh)/2; wx=iw+gap
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W:.1f} {H:.1f}" role="img" aria-label="Yuval Engineering">'
      f'<svg x="0" y="{iy:.1f}" width="{iw:.1f}" height="{ih:.1f}" viewBox="{iv}">{ib}</svg>'
      f'<svg x="{wx:.1f}" y="{wy:.1f}" width="{yw:.1f}" height="{yh:.1f}" viewBox="{yv}" fill="{c}" overflow="visible">{yb}</svg>'
      f'<svg x="{wx:.1f}" y="{wy+yh+fs*.4:.1f}" width="{ew:.1f}" height="{eh:.1f}" viewBox="{ev}" fill="{c}" overflow="visible">{eb}</svg></svg>')
for mode in ("light","dark"):
    open(f'{OUT}/logo-{mode}.svg','w').write(lock(mode))
iv,iw,ih,ib=inner(icon("light",212))
open(f'{OUT}/icon.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{iv}">{ib}</svg>')
print("ok")
