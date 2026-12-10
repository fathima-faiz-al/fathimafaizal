import os
from PIL import Image, ImageDraw, ImageFont

os.makedirs('public/images/gallery', exist_ok=True)

def create_ornate_image(filename, width, height, title, subtitle, note, is_portrait=True):
    # Deep burgundy background
    img = Image.new('RGB', (width, height), color=(48, 6, 12))
    draw = ImageDraw.Draw(img)

    # Gradient-like vignette effect
    for i in range(15):
        alpha = int(i * 1.5)
        rect = [i * 3, i * 3, width - i * 3, height - i * 3]
        draw.rectangle(rect, outline=(65 + i * 2, 10 + i, 20 + i))

    # Gold borders
    margin = 25
    draw.rectangle([margin, margin, width - margin, height - margin], outline=(212, 175, 55), width=3)
    draw.rectangle([margin + 8, margin + 8, width - margin - 8, height - margin - 8], outline=(170, 131, 50), width=1)

    # Corner diamond decorations
    corners = [
        (margin, margin),
        (width - margin, margin),
        (margin, height - margin),
        (width - margin, height - margin)
    ]
    for cx, cy in corners:
        draw.polygon([(cx, cy - 8), (cx + 8, cy), (cx, cy + 8), (cx - 8, cy)], fill=(212, 175, 55))

    # Center Islamic arch shape
    arch_margin_x = margin + 30
    arch_top_y = margin + 40
    arch_bottom_y = height - margin - 40
    draw.rectangle([arch_margin_x, arch_top_y + 60, width - arch_margin_x, arch_bottom_y], outline=(197, 160, 89), width=1)
    draw.arc([arch_margin_x, arch_top_y, width - arch_margin_x, arch_top_y + 120], start=180, end=0, fill=(212, 175, 55), width=2)

    # Monogram medallion in center
    medallion_y = height // 2 - 40
    draw.ellipse([width // 2 - 50, medallion_y - 50, width // 2 + 50, medallion_y + 50], outline=(212, 175, 55), width=2)
    draw.ellipse([width // 2 - 44, medallion_y - 44, width // 2 + 44, medallion_y + 44], outline=(170, 131, 50), width=1)

    # Text rendering using default font
    try:
        font_large = ImageFont.truetype("arial.ttf", 34)
        font_mid = ImageFont.truetype("arial.ttf", 22)
        font_small = ImageFont.truetype("arial.ttf", 14)
        font_mono = ImageFont.truetype("arial.ttf", 28)
    except:
        font_large = font_mid = font_small = font_mono = ImageFont.load_default()

    # Draw Monogram
    mono_text = "F & Z"
    draw.text((width // 2, medallion_y), mono_text, fill=(245, 230, 179), font=font_mono, anchor="mm")

    # Draw Title
    draw.text((width // 2, medallion_y + 85), title, fill=(245, 230, 179), font=font_large, anchor="mm")

    # Draw Subtitle
    draw.text((width // 2, medallion_y + 130), subtitle, fill=(212, 175, 55), font=font_mid, anchor="mm")

    # Draw Islamic blessing
    draw.text((width // 2, medallion_y + 175), "Barakallahu Lakuma", fill=(197, 160, 89), font=font_mid, anchor="mm")

    # Draw instruction note at bottom
    draw.text((width // 2, height - margin - 22), note, fill=(160, 130, 80), font=font_small, anchor="mm")

    img.save(filename, 'JPEG', quality=92)
    print(f"Created: {filename}")

# Generate portraits
create_ornate_image('public/images/bride.jpg', 800, 1000, "Fatima Zahra", "The Radiant Bride", "Place real bride photo at public/images/bride.jpg")
create_ornate_image('public/images/groom.jpg', 800, 1000, "Zayan Ahmed", "The Noble Groom", "Place real groom photo at public/images/groom.jpg")
create_ornate_image('public/images/couple.jpg', 1200, 800, "Fatima & Zayan", "The Blessed Couple", "Place real couple photo at public/images/couple.jpg", is_portrait=False)

# Generate gallery photos
gallery_items = [
    ("public/images/gallery/photo1.jpg", "Blessed Beginnings", "Two Souls United in Faith", "Add gallery photo to public/images/gallery/photo1.jpg"),
    ("public/images/gallery/photo2.jpg", "The Radiant Bride", "Adorned in Grace & Modesty", "Add gallery photo to public/images/gallery/photo2.jpg"),
    ("public/images/gallery/photo3.jpg", "The Noble Groom", "Stepping Forward with Honor", "Add gallery photo to public/images/gallery/photo3.jpg"),
    ("public/images/gallery/photo4.jpg", "Sacred Rings & Vows", "A Sacred Eternal Pledge", "Add gallery photo to public/images/gallery/photo4.jpg"),
    ("public/images/gallery/photo5.jpg", "Royal Grandeur", "Banquet of Joy & Light", "Add gallery photo to public/images/gallery/photo5.jpg"),
    ("public/images/gallery/photo6.jpg", "Dua & Celebration", "Surrounded by Loving Prayers", "Add gallery photo to public/images/gallery/photo6.jpg"),
]

for path, title, subtitle, note in gallery_items:
    create_ornate_image(path, 900, 650, title, subtitle, note, is_portrait=False)

print("All placeholder images created successfully!")
