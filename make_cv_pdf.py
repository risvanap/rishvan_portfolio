import os

def create_pdf(filename):
    # Minimal pure Python PDF generator
    content = """%PDF-1.4
1 0 obj
<<
  /Type /Catalog
  /Pages 2 0 R
>>
endobj
2 0 obj
<<
  /Type /Pages
  /Kids [3 0 R]
  /Count 1
>>
endobj
3 0 obj
<<
  /Type /Page
  /Parent 2 0 R
  /MediaBox [0 0 595.28 841.89]
  /Contents 4 0 R
  /Resources <<
    /Font <<
      /F1 5 0 R
      /F2 6 0 R
    >>
  >>
>>
endobj
4 0 obj
<<
  /Length {stream_len}
>>
stream
{stream}
endstream
endobj
5 0 obj
<<
  /Type /Font
  /Subtype /Type1
  /BaseFont /Helvetica-Bold
>>
endobj
6 0 obj
<<
  /Type /Font
  /Subtype /Type1
  /BaseFont /Helvetica
>>
endobj
xref
0 7
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000280 00000 n 
0000000000 00000 n 
0000000000 00000 n 
trailer
<<
  /Size 7
  /Root 1 0 R
>>
startxref
{xref_pos}
%%EOF"""

    stream_content = """BT
/F1 26 Tf
40 780 Td
(RISHVAN A P) Tj
/F1 14 Tf
0 -26 Td
(UI/UX DESIGNER) Tj
/F2 10 Tf
0 -18 Td
(Location: Kerala, India | Email: risvanap28@gmail.com | Phone: +91 8086380373) Tj
/F2 10 Tf
0 -15 Td
(Portfolio: risvanap.github.io | LinkedIn: linkedin.com/in/rishvanap) Tj

/F1 12 Tf
0 -30 Td
(BRAND STATEMENT & SUMMARY) Tj
/F2 10 Tf
0 -16 Td
(Creative designer and technology enthusiast passionate about building intuitive digital) Tj
0 -14 Td
(experiences, powerful visual identities, and modern web solutions. Interests span UI/UX) Tj
0 -14 Td
(design, graphic design, video editing, web development, and ethical hacking.) Tj

/F1 12 Tf
0 -26 Td
(CORE SKILLS & DISCIPLINES) Tj
/F1 10 Tf
0 -16 Td
(Design:) Tj
/F2 10 Tf
45 0 Td
(UI/UX Design, Figma & Prototyping, Wireframing, Visual Design, Typography) Tj
-45 -14 Td
/F1 10 Tf
(Creative:) Tj
/F2 10 Tf
48 0 Td
(Graphic Design, Poster Design, Video Editing, Motion Graphics, DaVinci Resolve) Tj
-48 -14 Td
/F1 10 Tf
(Technology:) Tj
/F2 10 Tf
65 0 Td
(HTML5, CSS3, JavaScript, Responsive Web Design, Python, Ethical Hacking) Tj

-65 -26 Td
/F1 12 Tf
(FEATURED PROJECTS) Tj
/F1 10 Tf
0 -16 Td
(1. LifeDrop: Blood Donor Finder) Tj
/F2 9.5 Tf
0 -13 Td
(Web & mobile app concept connecting patients with nearby blood donors by blood group & district.) Tj
/F1 10 Tf
0 -16 Td
(2. Lyndra Garden: E-Commerce Storefront) Tj
/F2 9.5 Tf
0 -13 Td
(Indoor plant e-commerce concept featuring plant care difficulty filters, cart, and clean UX.) Tj
/F1 10 Tf
0 -16 Td
(3. Mobile Store UI/UX) Tj
/F2 9.5 Tf
0 -13 Td
(Modern smartphone store UI featuring interactive spec comparisons and streamlined checkout.) Tj
/F1 10 Tf
0 -16 Td
(4. Creative Poster Designs) Tj
/F2 9.5 Tf
0 -13 Td
(Collection of cinematic event posters, Swiss typography layouts, and marketing creatives.) Tj
/F1 10 Tf
0 -16 Td
(5. Video Editing Portfolio) Tj
/F2 9.5 Tf
0 -13 Td
(Cinematic video edits, commercial promo reels, color grading, and short-form storytelling.) Tj

/F1 12 Tf
0 -26 Td
(WORK PROCESS) Tj
/F2 9.5 Tf
0 -15 Td
(01. Discover - Understand requirements | 02. Design - Wireframes & UI concepts) Tj
0 -13 Td
(03. Develop - Responsive frontend code | 04. Deliver - Quality audit & deployment) Tj

ET"""

    stream_len = len(stream_content.encode('utf-8'))
    
    # Simple direct byte assembly
    pdf_bytes = f"""%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>
endobj
4 0 obj
<< /Length {stream_len} >>
stream
{stream_content}
endstream
endobj
5 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>
endobj
6 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
xref
0 7
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000257 00000 n 
0000002200 00000 n 
0000002277 00000 n 
trailer
<< /Size 7 /Root 1 0 R >>
startxref
2350
%%EOF"""

    with open(filename, 'wb') as f:
        f.write(pdf_bytes.encode('latin1'))

if __name__ == '__main__':
    target1 = r"C:\Users\BITS WORLD\.gemini\antigravity-ide\scratch\rishvan-portfolio\public\rishvan-ap-cv.pdf"
    create_pdf(target1)
    print("PDF created successfully at", target1)
