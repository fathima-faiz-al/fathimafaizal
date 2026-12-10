from PIL import Image, ImageDraw, ImageFont
import math

width = 1080
height = 1920 # Mobile wallpaper / background ratio (9:16)

# Create soft luminous cream/ivory and subtle rose-gold background
img = Image.new('RGB', (width, height), color=(253, 248, 242))
draw = ImageDraw.Draw(img)

# Soft radial/vertical gradient from warm cream to soft blush rose
for y in range(height):
    ratio = y / height
    r = int(253 - ratio * 15) # 253 -> 238
    g = int(248 - ratio * 28) # 248 -> 220
    b = int(242 - ratio * 26) # 242 -> 216
    draw.line([(0, y), (width, y)], fill=(r, g, b))

# Subtle ornamental Islamic floral mandala / arch in soft antique gold
center_x = width // 2
center_y = int(height * 0.42)

# Concentric geometric Islamic circles
for r in [420, 360, 300, 240, 180, 120]:
    draw.ellipse([center_x - r, center_y - r, center_x + r, center_y + r], outline=(218, 185, 120), width=2)

# Radial petal rays
for angle in range(0, 360, 15):
    rad = math.radians(angle)
    x1 = center_x + math.cos(rad) * 180
    y1 = center_y + math.sin(rad) * 180
    x2 = center_x + math.cos(rad) * 360
    y2 = center_y + math.sin(rad) * 360
    draw.line([(x1, y1), (x2, y2)], fill=(225, 195, 135), width=1)

# Subtle Islamic Arch outline
arch_top = int(height * 0.12)
arch_w = 460
draw.arc([center_x - arch_w, arch_top, center_x + arch_w, arch_top + 500], start=180, end=0, fill=(212, 175, 55), width=3)
draw.line([(center_x - arch_w, arch_top + 250), (center_x - arch_w, height - 200)], fill=(212, 175, 55), width=3)
draw.line([(center_x + arch_w, arch_top + 250), (center_x + arch_w, height - 200)], fill=(212, 175, 55), width=3)

# Double inner gold border
draw.rectangle([50, 50, width - 50, height - 50], outline=(212, 175, 55), width=2)
draw.rectangle([65, 65, width - 65, height - 65], outline=(230, 205, 150), width=1)

# Monogram and Couple Title
try:
    font_large = ImageFont.truetype("arial.ttf", 60)
    font_mid = ImageFont.truetype("arial.ttf", 36)
    font_small = ImageFont.truetype("arial.ttf", 26)
except:
    font_large = font_mid = font_small = ImageFont.load_default()

draw.text((center_x, center_y - 60), "F & F", fill=(185, 140, 50), font=font_large, anchor="mm")
draw.text((center_x, center_y + 30), "Faizal & Fathima", fill=(130, 25, 45), font=font_mid, anchor="mm")
draw.text((center_x, center_y + 85), "فَيْصَل وَ فَاطِمَة", fill=(170, 125, 45), font=font_mid, anchor="mm")
draw.text((center_x, center_y + 145), "30th December 2026", fill=(120, 80, 40), font=font_small, anchor="mm")

# Save as couple.jpg and hero-bg.jpg
img.save('public/images/couple.jpg', 'JPEG', quality=95)
img.save('public/images/hero-bg.jpg', 'JPEG', quality=95)

print("Generated lighter mobile background image: public/images/couple.jpg & hero-bg.jpg")
