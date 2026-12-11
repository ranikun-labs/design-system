#!/usr/bin/env python3
"""색 구간 면적 계산 (픽셀 기준). 객체(버튼·글자·카드) 면적이 아니다.

사용: python3 -I measure-color.py <출력.json> <png> [<png> ...]
출력: 입력 PNG마다 색 구간(양자화 bin)별 픽셀 비율, 중립 비율, 평균 채도·명도, PNG sha256.

정의 (결과 JSON의 "definition"에도 같이 기록된다):
- 양자화: 채널당 값 >> 5 로 8단계 (총 512 bin). bin 대표색 = 단계*32+16.
- 중립 픽셀(두 기준을 모두 보고):
  (a) HSL 채도 S < 0.12 (neutral_hsl_area_pct, 이전 capture.js 기준과 동일). 채도 S는 mx==mn이면 0,
      L>0.5면 (mx-mn)/(2-mx-mn), 아니면 (mx-mn)/(mx+mn).
  (b) 크로마 max-min < 16/255 (neutral_chroma_area_pct). 밝은 회색(예: 242,244,246)은 (a)에서 S≈0.18로
      "유채색"으로 잘못 잡히므로, 면적 해석에는 (b)를 우선 쓴다.
- 평균 채도·명도: 전 픽셀 산술 평균 (S, L 기준은 위와 동일).
- 면적%는 "색 구간이 차지한 픽셀 비율"이다. 같은 색이라도 글자 안티앨리어싱·배경·버튼이 섞이므로
  그래픽 객체 면적으로 해석하지 않는다.
- 측정 대상 PNG는 measure-product.js가 만든 제품 영역 캡처(1440x900, 제외 요소 숨김)다.
"""
import hashlib
import json
import os
import sys

import numpy as np
from PIL import Image

SHIFT = 5          # 채널당 값 >> 5 : 8단계
NEUTRAL_S = 0.12   # 이 미만이면 중립 픽셀 (HSL 채도 기준, capture.js 이력과 동일)
NEUTRAL_CHROMA = 16 / 255.0  # max-min 이 이 미만이면 무채색 (밝은 회색의 HSL 채도 과대 판정 보정)
TOP_N = 8


def bin_center(k):
    r, g, b = (k >> 6) & 7, (k >> 3) & 7, k & 7
    return (r * 32 + 16, g * 32 + 16, b * 32 + 16)


def sha256(path):
    h = hashlib.sha256()
    with open(path, 'rb') as f:
        for chunk in iter(lambda: f.read(1 << 20), b''):
            h.update(chunk)
    return h.hexdigest()


def analyze(path):
    arr = np.asarray(Image.open(path).convert('RGB'), dtype=np.uint8).reshape(-1, 3)
    n = arr.shape[0]
    keys = ((arr[:, 0] >> SHIFT).astype(np.int32) * 64
            + (arr[:, 1] >> SHIFT).astype(np.int32) * 8
            + (arr[:, 2] >> SHIFT).astype(np.int32))
    counts = np.bincount(keys, minlength=512)

    f = arr.astype(np.float64) / 255.0
    mx = f.max(axis=1)
    mn = f.min(axis=1)
    light = (mx + mn) / 2.0
    d = mx - mn
    sat = np.where(
        d == 0, 0.0,
        np.where(light > 0.5, d / np.maximum(2.0 - mx - mn, 1e-12), d / np.maximum(mx + mn, 1e-12)),
    )
    neutral = int(np.count_nonzero(sat < NEUTRAL_S))
    neutral_chroma = int(np.count_nonzero((mx - mn) < NEUTRAL_CHROMA))

    order = np.argsort(-counts, kind='stable')[:TOP_N]
    top = []
    for k in order:
        r, g, b = bin_center(int(k))
        top.append({'bin_index': int(k), 'rgb_center': [r, g, b],
                    'area_pct': round(100.0 * counts[k] / n, 3)})
    return {
        'file': os.path.basename(path),
        'sha256': sha256(path),
        'width': int(Image.open(path).size[0]),
        'height': int(Image.open(path).size[1]),
        'sampled_px': int(n),
        'top_bins': top,
        'neutral_hsl_area_pct': round(100.0 * neutral / n, 3),
        'neutral_chroma_area_pct': round(100.0 * neutral_chroma / n, 3),
        'chromatic_chroma_area_pct': round(100.0 * (n - neutral_chroma) / n, 3),
        'mean_saturation': round(float(sat.mean()), 4),
        'mean_lightness': round(float(light.mean()), 4),
    }


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        return 2
    out_path, pngs = sys.argv[1], sys.argv[2:]
    result = {
        'definition': {
            'quantization': '채널당 값 >> 5 (8단계, 총 512 bin), bin 대표색 = 단계*32+16',
            'neutral_rule_hsl': 'HSL 채도 S < 0.12 이면 중립 (이력 기준, 밝은 회색 과대 판정 있음)',
            'neutral_rule_chroma': 'max-min < 16/255 이면 무채색 (면적 해석 우선 기준)',
            'saturation': 'mx==mn 이면 0; L>0.5 이면 (mx-mn)/(2-mx-mn); 아니면 (mx-mn)/(mx+mn)',
            'area_meaning': '색 구간이 차지한 픽셀 비율. 그래픽 객체 면적이 아님',
            'python': 'numpy + Pillow (실행 시 python3 -I)',
        },
        'images': [analyze(p) for p in pngs],
    }
    with open(out_path, 'w', encoding='utf-8') as f:
        json.dump(result, f, ensure_ascii=False, indent=1)
        f.write('\n')
    print('wrote', out_path, len(pngs), 'images')
    return 0


if __name__ == '__main__':
    sys.exit(main())
