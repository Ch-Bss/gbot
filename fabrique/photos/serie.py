import sys, os; from multiprocessing import Pool; from journal import *; import choix; from PIL import Image, ImageDraw, ImageFont
Q = 50
def un(nom):
    im = presse(nom, 4.7, .52, 1.0, graine=sum(map(ord, nom)) * 7 % 9973); ecrit(im, f'../page/img/villes/{nom}.webp', Q); return nom, os.path.getsize(f'../page/img/villes/{nom}.webp')
if __name__ == '__main__':
    N = sys.argv[1:] or list(choix.VILLES)
    with Pool(2) as p: L = p.map(un, N)
    print(len(L), 'photos', sum(s for _, s in L) // 1024, 'Ko au total ; max', max(L, key=lambda a: a[1]), 'min', min(L, key=lambda a: a[1]))
    P = ImageFont.truetype('/home/claude/essai/polices/CourierPrime-Bold.ttf', 17); V = list(choix.VILLES)
    for k in range(0, 60, 20):
        S = Image.new('RGB', (5 * 316, 4 * 232), (30, 30, 26)); d = ImageDraw.Draw(S)
        for i, n in enumerate(V[k:k + 20]): im = Image.open(f'../page/img/villes/{n}.webp').resize((312, 208), Image.LANCZOS); a, b = (i % 5) * 316, (i // 5) * 232; S.paste(im, (a, b)); d.text((a + 4, b + 210), n, font=P, fill=(240, 220, 160))
        S.save(f'serie{k // 20}.jpg', quality=84)
