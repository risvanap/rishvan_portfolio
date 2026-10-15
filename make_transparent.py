from PIL import Image, ImageFilter

def make_hero_transparent(input_path, output_path):
    img = Image.open(input_path).convert("RGBA")
    datas = img.getdata()

    new_data = []
    # Sample corner pixel to know background color
    bg_r, bg_g, bg_b, _ = datas[0]

    for item in datas:
        r, g, b, a = item
        # If color is close to background light tone
        dist = ((r - bg_r)**2 + (g - bg_g)**2 + (b - bg_b)**2) ** 0.5
        if dist < 45 or (r > 215 and g > 210 and b > 200 and abs(r - g) < 18 and abs(g - b) < 18):
            new_data.append((r, g, b, 0))
        else:
            new_data.append(item)

    img.putdata(new_data)
    # Smooth edges with alpha channel
    r, g, b, alpha = img.split()
    alpha = alpha.filter(ImageFilter.GaussianBlur(radius=0.8))
    img.putalpha(alpha)
    img.save(output_path, "PNG")
    print("Saved:", output_path)

def make_about_transparent(input_path, output_path):
    img = Image.open(input_path).convert("RGBA")
    datas = img.getdata()

    new_data = []
    for item in datas:
        r, g, b, a = item
        brightness = (r + g + b) / 3.0
        if brightness < 20:
            new_data.append((r, g, b, 0))
        elif brightness < 35:
            alpha = int(((brightness - 20) / 15.0) * 255)
            new_data.append((r, g, b, alpha))
        else:
            new_data.append(item)

    img.putdata(new_data)
    img.save(output_path, "PNG")
    print("Saved:", output_path)

if __name__ == '__main__':
    hero_in = r"C:\Users\BITS WORLD\.gemini\antigravity-ide\scratch\rishvan-portfolio\src\assets\rishvan-hero.jpg"
    hero_out = r"C:\Users\BITS WORLD\.gemini\antigravity-ide\scratch\rishvan-portfolio\src\assets\rishvan-hero.png"
    make_hero_transparent(hero_in, hero_out)

    about_in = r"C:\Users\BITS WORLD\.gemini\antigravity-ide\scratch\rishvan-portfolio\src\assets\rishvan-about.jpg"
    about_out = r"C:\Users\BITS WORLD\.gemini\antigravity-ide\scratch\rishvan-portfolio\src\assets\rishvan-about.png"
    make_about_transparent(about_in, about_out)
