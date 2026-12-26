import sys,math
def toLin(c): c/=255; return c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4
def fromLin(c): c=max(0,min(1,c)); return round(255*(12.92*c if c<=.0031308 else 1.055*c**(1/2.4)-.055))
def lch(h):
    r,g,b=[toLin(int(h[i:i+2],16)) for i in (1,3,5)]
    l=(.4122214708*r+.5363325363*g+.0514459929*b)**(1/3); m=(.2119034982*r+.6806995451*g+.1073969566*b)**(1/3); s=(.0883024619*r+.2817188376*g+.6299787005*b)**(1/3)
    L=.2104542553*l+.793617785*m-.0040720468*s; a=1.9779984951*l-2.428592205*m+.4505937099*s; B=.0259040371*l+.7827717662*m-.808675766*s
    return L,math.hypot(a,B),math.degrees(math.atan2(B,a))%360
def hexof(L,C,H):
    a,b=C*math.cos(math.radians(H)),C*math.sin(math.radians(H))
    l=(L+.3963377774*a+.2158037573*b)**3; m=(L-.1055613458*a-.0638541728*b)**3; s=(L-.0894841775*a-1.291485548*b)**3
    r=4.0767416621*l-3.3077115913*m+.2309699292*s; g=-1.2684380046*l+2.6097574011*m-.3413193965*s; B=-.0041960863*l-.7034186147*m+1.707614701*s
    return '#%02x%02x%02x'%tuple(fromLin(x) for x in (r,g,B))
def lum(h): return sum(k*toLin(int(h[i:i+2],16)) for k,i in ((.2126,1),(.7152,3),(.0722,5)))
def cr(a,b):
    x,y=sorted((lum(a),lum(b)),reverse=True); return (x+.05)/(y+.05)
if __name__=='__main__':
    for n,h in dict(canvas='#241640',default='#2f1d52',raised='#3a2462',lifted='#4a3175',dusk700='#5b4386',cp900='#245530',cp800='#2f6b3b',sl900='#5c4900',sl800='#765e04',paper100='#fff4e0',reef100='#ffd4cc',reef500='#f2695a').items():
        print(n,h,'L %.3f C %.3f H %.0f'%lch(h),'beyaz %.1f'%cr(h,'#f7f5ff'))
    for n,(L,C,H) in dict(paper900=(.375,.035,20),paper900b=(.375,.04,350),paper900c=(.38,.045,55),paper800=(.44,.04,20),reef900=(.39,.085,12),reef900b=(.39,.08,355),reef800=(.46,.09,12)).items():
        h=hexof(L,C,H); print(n,h,'beyaz %.1f'%cr(h,'#f7f5ff'),'canvas %.2f'%cr(h,'#241640'))
