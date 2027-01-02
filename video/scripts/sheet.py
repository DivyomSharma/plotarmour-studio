import sys, glob
from PIL import Image
comp, d, out = sys.argv[1], sys.argv[2], sys.argv[3]
files = sorted(glob.glob(f'{d}/{comp}-*.jpg'))
land = '16x9' in comp
tw, th = (640, 360) if land else (270, 480)
cols = 3 if land else 6
ims = [Image.open(f).resize((tw, th)) for f in files]
rows = (len(ims) + cols - 1) // cols
W = Image.new('RGB', (cols * tw, rows * th), 'white')
for i, im in enumerate(ims):
    W.paste(im, ((i % cols) * tw, (i // cols) * th))
W.save(out, quality=88)
print(len(files), 'frames')
