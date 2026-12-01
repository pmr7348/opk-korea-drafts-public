#!/usr/bin/env python3
"""WCAG 2.1 대비 계산기.

사용법:
  python3 contrast.py <글자색> <배경색> [글자크기px] [bold]
  python3 contrast.py "#505050" "#FFFFFF" 14
  python3 contrast.py "#9FA2AA" "#F2F3F5" 13
  python3 contrast.py "#E5E5EC" "#FFFFFF" ui      # UI 요소(테두리·아이콘) 기준 3:1
색은 #RGB, #RRGGBB, #RRGGBBAA(배경 위에 합성) 형식을 받는다.
"""
import sys


def parse(c):
    c = c.strip().lstrip('#')
    if len(c) == 3:
        c = ''.join(ch * 2 for ch in c)
    r, g, b = (int(c[i:i + 2], 16) for i in (0, 2, 4))
    a = int(c[6:8], 16) / 255 if len(c) == 8 else 1.0
    return (r, g, b), a


def blend(fg, a, bg):
    return tuple(round(f * a + b * (1 - a)) for f, b in zip(fg, bg))


def lum(rgb):
    def ch(v):
        v /= 255
        return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4
    r, g, b = (ch(v) for v in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def ratio(fg, bg):
    l1, l2 = sorted((lum(fg), lum(bg)), reverse=True)
    return (l1 + 0.05) / (l2 + 0.05)


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(1)
    bg, _ = parse(sys.argv[2])
    fg, a = parse(sys.argv[1])
    if a < 1:
        fg = blend(fg, a, bg)
    r = ratio(fg, bg)
    mode = sys.argv[3] if len(sys.argv) > 3 else '14'
    if mode == 'ui':
        need, kind = 3.0, 'UI 요소'
    else:
        size = float(mode)
        bold = len(sys.argv) > 4 and sys.argv[4].lower() in ('bold', 'b', '600', '700')
        large = size >= 24 or (bold and size >= 18.66)
        need, kind = (3.0, '큰 글자') if large else (4.5, '작은 글자')
    verdict = '통과' if r >= need else '미달'
    print(f'대비 {r:.2f}:1 / 기준 {need}:1 ({kind}) → {verdict}')
    sys.exit(0 if r >= need else 2)


if __name__ == '__main__':
    main()
