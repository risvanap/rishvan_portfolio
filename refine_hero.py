from PIL import Image, ImageFilter
from collections import deque

def create_hero_cutout(input_path, output_path):
    img = Image.open(input_path).convert("RGB")
    w, h = img.size
    pixels = img.load()

    # We will find all background pixels connected to image borders
    visited = bytearray(w * h)
    queue = deque()

    # Seed top edge, left edge, right edge
    for x in range(w):
        queue.append((x, 0))
        visited[0 * w + x] = 1
    for y in range(h):
        if not visited[y * w + 0]:
            queue.append((0, y))
            visited[y * w + 0] = 1
        if not visited[y * w + (w - 1)]:
            queue.append((w - 1, y))
            visited[y * w + (w - 1)] = 1

    bg_r, bg_g, bg_b = 239, 234, 228

    # BFS flood fill for background
    while queue:
        x, y = queue.popleft()
        r, g, b = pixels[x, y]

        # Check neighbors
        for nx, ny in ((x+1, y), (x-1, y), (x, y+1), (x, y-1)):
            if 0 <= nx < w and 0 <= ny < h:
                idx = ny * w + nx
                if not visited[idx]:
                    nr, ng, nb = pixels[nx, ny]
                    # Color difference to background sample
                    diff = ((nr - bg_r)**2 + (ng - bg_g)**2 + (nb - bg_b)**2) ** 0.5
                    # Is it background?
                    # The background in rishvan-hero is very light gray/cream (r>210, g>205, b>195)
                    if diff < 55 or (nr > 205 and ng > 200 and nb > 195 and abs(nr-ng) < 20 and abs(ng-nb) < 20):
                        visited[idx] = 1
                        queue.append((nx, ny))

    # Create alpha channel: 0 for background, 255 for foreground
    alpha_img = Image.new("L", (w, h), 255)
    alpha_pixels = alpha_img.load()
    for y in range(h):
        for x in range(w):
            if visited[y * w + x]:
                alpha_pixels[x, y] = 0

    # Slight blur on alpha mask for anti-aliasing edges
    alpha_smooth = alpha_img.filter(ImageFilter.GaussianBlur(radius=1.2))

    # Save RGBA image
    rgba_img = img.convert("RGBA")
    rgba_img.putalpha(alpha_smooth)
    rgba_img.save(output_path, "PNG")
    print(f"Hero cutout saved: {output_path}")

create_hero_cutout(
    r"src/assets/rishvan-hero.jpg",
    r"src/assets/rishvan-hero.png"
)
