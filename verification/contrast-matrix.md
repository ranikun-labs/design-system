# Task 2: WCAG contrast matrix (DTCG resolved values)

Text pairs need 4.5:1, non-text pairs need 3:1 (WCAG 1.4.3 / 1.4.11). Ratio computed from sRGB relative luminance of the resolved hex values.
Combos: finance/light/comfortable, finance/dark/comfortable, carelog-b/light/compact, carelog-b/dark/compact, and carelog-a light/dark (compact, comparison only).
Known candidate gaps (verification/contrast-exceptions.json) keep the true ratio and FAIL marker here; the gate reports them as WARN, not PASS.

| pair (fg on bg) | req | finance/light/comfortable | finance/dark/comfortable | carelog-b/light/compact | carelog-b/dark/compact | carelog-a/light/compact (cmp) | carelog-a/dark/compact (cmp) | devai/light/comfortable | devai/dark/comfortable |
|---|---|---|---|---|---|---|---|---|---|
| `text.strong` on `bg.page` | 4.5:1 | 15.02 PASS | 17.15 PASS | 15.02 PASS | 17.15 PASS | 15.02 PASS | 17.15 PASS | 15.02 PASS | 17.15 PASS |
| `text.strong` on `surface.card` | 4.5:1 | 16.56 PASS | 15.34 PASS | 16.56 PASS | 15.34 PASS | 16.56 PASS | 15.34 PASS | 16.56 PASS | 15.34 PASS |
| `text.strong` on `surface.inset` | 4.5:1 | 15.02 PASS | 13.80 PASS | 15.02 PASS | 13.80 PASS | 15.02 PASS | 13.80 PASS | 15.02 PASS | 13.80 PASS |
| `text.body` on `bg.page` | 4.5:1 | 9.97 PASS | 12.92 PASS | 9.97 PASS | 12.92 PASS | 9.97 PASS | 12.92 PASS | 9.97 PASS | 12.92 PASS |
| `text.body` on `surface.card` | 4.5:1 | 11.00 PASS | 11.56 PASS | 11.00 PASS | 11.56 PASS | 11.00 PASS | 11.56 PASS | 11.00 PASS | 11.56 PASS |
| `text.body` on `surface.inset` | 4.5:1 | 9.97 PASS | 10.40 PASS | 9.97 PASS | 10.40 PASS | 9.97 PASS | 10.40 PASS | 9.97 PASS | 10.40 PASS |
| `text.secondary` on `bg.page` | 4.5:1 | 6.45 PASS | 9.85 PASS | 6.45 PASS | 9.85 PASS | 6.45 PASS | 9.85 PASS | 6.45 PASS | 9.85 PASS |
| `text.secondary` on `surface.card` | 4.5:1 | 7.11 PASS | 8.81 PASS | 7.11 PASS | 8.81 PASS | 7.11 PASS | 8.81 PASS | 7.11 PASS | 8.81 PASS |
| `text.secondary` on `surface.inset` | 4.5:1 | 6.45 PASS | 7.93 PASS | 6.45 PASS | 7.93 PASS | 6.45 PASS | 7.93 PASS | 6.45 PASS | 7.93 PASS |
| `text.tertiary` on `bg.page` | 4.5:1 | 5.30 PASS | 7.30 PASS | 5.30 PASS | 7.30 PASS | 5.30 PASS | 7.30 PASS | 5.30 PASS | 7.30 PASS |
| `text.tertiary` on `surface.card` | 4.5:1 | 5.84 PASS | 6.53 PASS | 5.84 PASS | 6.53 PASS | 5.84 PASS | 6.53 PASS | 5.84 PASS | 6.53 PASS |
| `text.tertiary` on `surface.inset` | 4.5:1 | 5.30 PASS | 5.87 PASS | 5.30 PASS | 5.87 PASS | 5.30 PASS | 5.87 PASS | 5.30 PASS | 5.87 PASS |
| `status.success.fg` on `status.success.bg` | 4.5:1 | 5.81 PASS | 7.43 PASS | 5.81 PASS | 7.43 PASS | 5.81 PASS | 7.43 PASS | 5.81 PASS | 7.43 PASS |
| `status.warning.fg` on `status.warning.bg` | 4.5:1 | 6.15 PASS | 7.97 PASS | 6.15 PASS | 7.97 PASS | 6.15 PASS | 7.97 PASS | 6.15 PASS | 7.97 PASS |
| `status.danger.fg` on `status.danger.bg` | 4.5:1 | 5.02 PASS | 7.16 PASS | 5.02 PASS | 7.16 PASS | 5.02 PASS | 7.16 PASS | 5.02 PASS | 7.16 PASS |
| `status.conflict.fg` on `status.conflict.bg` | 4.5:1 | 5.97 PASS | 6.92 PASS | 5.97 PASS | 6.92 PASS | 5.97 PASS | 6.92 PASS | 5.97 PASS | 6.92 PASS |
| `status.info.fg` on `status.info.bg` | 4.5:1 | 7.09 PASS | 7.16 PASS | 7.09 PASS | 7.16 PASS | 7.09 PASS | 7.16 PASS | 7.09 PASS | 7.16 PASS |
| `status.neutral.fg` on `status.neutral.bg` | 4.5:1 | 6.00 PASS | 7.03 PASS | 6.00 PASS | 7.03 PASS | 6.00 PASS | 7.03 PASS | 6.00 PASS | 7.03 PASS |
| `status.success.fg` on `surface.card` | 4.5:1 | 6.61 PASS | 8.78 PASS | 6.61 PASS | 8.78 PASS | 6.61 PASS | 8.78 PASS | 6.61 PASS | 8.78 PASS |
| `status.warning.fg` on `surface.card` | 4.5:1 | 6.86 PASS | 9.13 PASS | 6.86 PASS | 9.13 PASS | 6.86 PASS | 9.13 PASS | 6.86 PASS | 9.13 PASS |
| `status.danger.fg` on `surface.card` | 4.5:1 | 5.77 PASS | 7.51 PASS | 5.77 PASS | 7.51 PASS | 5.77 PASS | 7.51 PASS | 5.77 PASS | 7.51 PASS |
| `status.conflict.fg` on `surface.card` | 4.5:1 | 7.01 PASS | 7.27 PASS | 7.01 PASS | 7.27 PASS | 7.01 PASS | 7.27 PASS | 7.01 PASS | 7.27 PASS |
| `status.info.fg` on `surface.card` | 4.5:1 | 8.20 PASS | 7.83 PASS | 8.20 PASS | 7.83 PASS | 8.20 PASS | 7.83 PASS | 8.20 PASS | 7.83 PASS |
| `status.neutral.fg` on `surface.card` | 4.5:1 | 7.11 PASS | 8.81 PASS | 7.11 PASS | 8.81 PASS | 7.11 PASS | 8.81 PASS | 7.11 PASS | 8.81 PASS |
| `brand.deep` on `brand.subtle` | 4.5:1 | 6.58 PASS | 7.85 PASS | 6.29 PASS | 9.53 PASS | 6.09 PASS | 9.46 PASS | 6.03 PASS | 8.51 PASS |
| `brand.strong` on `brand.subtle` | 4.5:1 | 4.74 PASS | 4.80 PASS | 4.46 FAIL | 5.91 PASS | 4.55 PASS | 5.68 PASS | 6.03 PASS | 8.51 PASS |
| `brand.deep` on `surface.card` | 4.5:1 | 7.55 PASS | 9.32 PASS | 7.43 PASS | 11.12 PASS | 7.24 PASS | 10.61 PASS | 7.23 PASS | 9.73 PASS |
| `brand.on-strong` on `brand.strong` | 4.5:1 | 5.43 PASS | 6.31 PASS | 5.27 PASS | 7.63 PASS | 5.42 PASS | 7.05 PASS | 7.23 PASS | 10.84 PASS |
| `status.danger.on-solid` on `status.danger.solid` | 4.5:1 | 5.77 PASS | 7.84 PASS | 5.77 PASS | 7.84 PASS | 5.77 PASS | 7.84 PASS | 5.77 PASS | 7.84 PASS |
| `text.body` on `surface.control` | 4.5:1 | 9.27 PASS | 9.22 PASS | 9.27 PASS | 9.22 PASS | 9.27 PASS | 9.22 PASS | 9.27 PASS | 9.22 PASS |
| `line.control` on `surface.card` | 3:1 | 3.86 PASS | 4.76 PASS | 3.86 PASS | 4.76 PASS | 3.86 PASS | 4.76 PASS | 3.86 PASS | 4.76 PASS |
| `line.control` on `bg.page` | 3:1 | 3.50 PASS | 5.33 PASS | 3.50 PASS | 5.33 PASS | 3.50 PASS | 5.33 PASS | 3.50 PASS | 5.33 PASS |
| `focus` on `bg.page` | 3:1 | 4.93 PASS | 6.37 PASS | 4.78 PASS | 7.70 PASS | 4.91 PASS | 7.12 PASS | 6.56 PASS | 10.88 PASS |
| `focus` on `surface.card` | 3:1 | 5.43 PASS | 5.70 PASS | 5.27 PASS | 6.89 PASS | 5.42 PASS | 6.37 PASS | 7.23 PASS | 9.73 PASS |
| `focus` on `brand.subtle` | 3:1 | 4.74 PASS | 4.80 PASS | 4.46 PASS | 5.91 PASS | 4.55 PASS | 5.68 PASS | 6.03 PASS | 8.51 PASS |
| `brand.strong` on `surface.card` | 3:1 | 5.43 PASS | 5.70 PASS | 5.27 PASS | 6.89 PASS | 5.42 PASS | 6.37 PASS | 7.23 PASS | 9.73 PASS |
| `text.strong` on `bg.work` | 4.5:1 | 16.56 PASS | 17.15 PASS | 16.56 PASS | 17.15 PASS | 16.56 PASS | 17.15 PASS | 16.56 PASS | 17.15 PASS |
| `text.body` on `bg.work` | 4.5:1 | 11.00 PASS | 12.92 PASS | 11.00 PASS | 12.92 PASS | 11.00 PASS | 12.92 PASS | 11.00 PASS | 12.92 PASS |
| `text.secondary` on `bg.work` | 4.5:1 | 7.11 PASS | 9.85 PASS | 7.11 PASS | 9.85 PASS | 7.11 PASS | 9.85 PASS | 7.11 PASS | 9.85 PASS |
| `text.tertiary` on `bg.work` | 4.5:1 | 5.84 PASS | 7.30 PASS | 5.84 PASS | 7.30 PASS | 5.84 PASS | 7.30 PASS | 5.84 PASS | 7.30 PASS |
| `brand.deep` on `bg.work` | 4.5:1 | 7.55 PASS | 10.42 PASS | 7.43 PASS | 12.43 PASS | 7.24 PASS | 11.86 PASS | 7.23 PASS | 10.88 PASS |
| `brand.strong` on `bg.work` | 4.5:1 | 5.43 PASS | 6.37 PASS | 5.27 PASS | 7.70 PASS | 5.42 PASS | 7.12 PASS | 7.23 PASS | 10.88 PASS |
| `status.danger.fg` on `bg.work` | 4.5:1 | 5.77 PASS | 8.39 PASS | 5.77 PASS | 8.39 PASS | 5.77 PASS | 8.39 PASS | 5.77 PASS | 8.39 PASS |
| `line.control` on `bg.work` | 3:1 | 3.86 PASS | 5.33 PASS | 3.86 PASS | 5.33 PASS | 3.86 PASS | 5.33 PASS | 3.86 PASS | 5.33 PASS |
| `focus` on `bg.work` | 3:1 | 5.43 PASS | 6.37 PASS | 5.27 PASS | 7.70 PASS | 5.42 PASS | 7.12 PASS | 7.23 PASS | 10.88 PASS |
| `brand.deep` on `bg.page` | 4.5:1 | 6.85 PASS | 10.42 PASS | 6.74 PASS | 12.43 PASS | 6.57 PASS | 11.86 PASS | 6.56 PASS | 10.88 PASS |
| `brand.strong` on `bg.page` | 4.5:1 | 4.93 PASS | 6.37 PASS | 4.78 PASS | 7.70 PASS | 4.91 PASS | 7.12 PASS | 6.56 PASS | 10.88 PASS |
| `brand.deep` on `surface.inset` | 4.5:1 | 6.85 PASS | 8.39 PASS | 6.74 PASS | 10.00 PASS | 6.57 PASS | 9.55 PASS | 6.56 PASS | 8.75 PASS |
| `brand.strong` on `surface.inset` | 4.5:1 | 4.93 PASS | 5.13 PASS | 4.78 PASS | 6.20 PASS | 4.91 PASS | 5.73 PASS | 6.56 PASS | 8.75 PASS |
| `focus` on `surface.inset` | 3:1 | 4.93 PASS | 5.13 PASS | 4.78 PASS | 6.20 PASS | 4.91 PASS | 5.73 PASS | 6.56 PASS | 8.75 PASS |

## Resolved hex per combo
| token | finance/light/comfortable | finance/dark/comfortable | carelog-b/light/compact | carelog-b/dark/compact | carelog-a/light/compact (cmp) | carelog-a/dark/compact (cmp) | devai/light/comfortable | devai/dark/comfortable |
|---|---|---|---|---|---|---|---|---|
| bg.page | #f2f4f6 | #0f1114 | #f2f4f6 | #0f1114 | #f2f4f6 | #0f1114 | #f2f4f6 | #0f1114 |
| surface.card | #ffffff | #1a1d21 | #ffffff | #1a1d21 | #ffffff | #1a1d21 | #ffffff | #1a1d21 |
| surface.inset | #f2f4f6 | #22262b | #f2f4f6 | #22262b | #f2f4f6 | #22262b | #f2f4f6 | #22262b |
| surface.control | #e9ecef | #2a2f35 | #e9ecef | #2a2f35 | #e9ecef | #2a2f35 | #e9ecef | #2a2f35 |
| text.strong | #191f28 | #f2f4f6 | #191f28 | #f2f4f6 | #191f28 | #f2f4f6 | #191f28 | #f2f4f6 |
| text.body | #333d4b | #d1d6db | #333d4b | #d1d6db | #333d4b | #d1d6db | #333d4b | #d1d6db |
| text.secondary | #4e5968 | #b4bcc5 | #4e5968 | #b4bcc5 | #4e5968 | #b4bcc5 | #4e5968 | #b4bcc5 |
| text.tertiary | #5b6673 | #98a2ad | #5b6673 | #98a2ad | #5b6673 | #98a2ad | #5b6673 | #98a2ad |
| line.control | #78838f | #7f8995 | #78838f | #7f8995 | #78838f | #7f8995 | #78838f | #7f8995 |
| brand.strong | #1d64d8 | #4f95ff | #007974 | #3cb7ab | #1c719a | #4fa8d6 | #216247 | #8fd3ac |
| brand.deep | #174fb0 | #9cc2ff | #00605c | #8fe0d6 | #005d84 | #a6d3ee | #216247 | #8fd3ac |
| brand.subtle | #e8f0fd | #172a4d | #d9f1ef | #0f2e2c | #dceefa | #13283a | #e7ece3 | #1c2b23 |
| brand.on-strong | #ffffff | #0b1220 | #ffffff | #0b1220 | #ffffff | #0b1220 | #ffffff | #0b130f |
| status.danger.solid | #c42336 | #ff7a87 | #c42336 | #ff7a87 | #c42336 | #ff7a87 | #c42336 | #ff7a87 |
| status.danger.on-solid | #ffffff | #1a0508 | #ffffff | #1a0508 | #ffffff | #1a0508 | #ffffff | #1a0508 |
| status.success.fg | #0a6b3b | #5fd08f | #0a6b3b | #5fd08f | #0a6b3b | #5fd08f | #0a6b3b | #5fd08f |
| status.success.bg | #e5f4ec | #12301f | #e5f4ec | #12301f | #e5f4ec | #12301f | #e5f4ec | #12301f |
| status.warning.fg | #8a4a00 | #f0b44c | #8a4a00 | #f0b44c | #8a4a00 | #f0b44c | #8a4a00 | #f0b44c |
| status.warning.bg | #fff1d6 | #33260c | #fff1d6 | #33260c | #fff1d6 | #33260c | #fff1d6 | #33260c |
| status.danger.fg | #c42336 | #ff8a95 | #c42336 | #ff8a95 | #c42336 | #ff8a95 | #c42336 | #ff8a95 |
| status.danger.bg | #fdebed | #3a1519 | #fdebed | #3a1519 | #fdebed | #3a1519 | #fdebed | #3a1519 |
| status.conflict.fg | #6b3fb4 | #b79cf0 | #6b3fb4 | #b79cf0 | #6b3fb4 | #b79cf0 | #6b3fb4 | #b79cf0 |
| status.conflict.bg | #f0eafb | #261a40 | #f0eafb | #261a40 | #f0eafb | #261a40 | #f0eafb | #261a40 |
| status.info.fg | #2a4f86 | #8fb2ea | #2a4f86 | #8fb2ea | #2a4f86 | #8fb2ea | #2a4f86 | #8fb2ea |
| status.info.bg | #e9eff8 | #172538 | #e9eff8 | #172538 | #e9eff8 | #172538 | #e9eff8 | #172538 |
| status.neutral.fg | #4e5968 | #b4bcc5 | #4e5968 | #b4bcc5 | #4e5968 | #b4bcc5 | #4e5968 | #b4bcc5 |
| status.neutral.bg | #e9ecef | #2a2f35 | #e9ecef | #2a2f35 | #e9ecef | #2a2f35 | #e9ecef | #2a2f35 |

## FAIL list (1; 후보 토큰 known gap 1)
- carelog-b/light/compact : `brand.strong` on `brand.subtle` = 4.46 < 4.5 (known candidate gap: 후보 토큰, Jira RPL-463)
