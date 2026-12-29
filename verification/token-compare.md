# Task 1: DTCG <-> tokens.css comparison

## Resolution summary (per combo)
| combo | tokens resolved | compared to CSS | mismatches | DTCG->CSS var not defined | unresolved/cycle |
|---|---|---|---|---|---|
| finance/light/comfortable | 165 | 86 | 0 | 0 | 0 |
| finance/dark/comfortable | 165 | 86 | 0 | 0 | 0 |
| carelog-b/light/compact | 165 | 86 | 0 | 0 | 0 |
| carelog-b/dark/compact | 165 | 86 | 0 | 0 | 0 |
| carelog-a/light/compact (cmp) | 165 | 86 | 0 | 0 | 0 |
| carelog-a/dark/compact (cmp) | 165 | 86 | 0 | 0 | 0 |
| devai/light/comfortable | 165 | 86 | 0 | 0 | 0 |
| devai/dark/comfortable | 165 | 86 | 0 | 0 | 0 |

## Unresolved aliases / cycles: 0

## Mismatches (DTCG vs CSS)
| combo | path | CSS var | DTCG | CSS |
|---|---|---|---|---|
| (none) | | | | |

## DTCG tokens whose CSS var is missing (per combo)
- (none)

## CSS variables with no DTCG counterpart
- (none)

## DTCG tokens with no CSS counterpart (reason)
- font.size.12 : font scale consumed via typography roles
- font.size.13 : font scale consumed via typography roles
- font.size.14 : font scale consumed via typography roles
- font.size.15 : font scale consumed via typography roles
- font.size.16 : font scale consumed via typography roles
- font.size.18 : font scale consumed via typography roles
- font.size.20 : font scale consumed via typography roles
- font.size.22 : font scale consumed via typography roles
- font.size.24 : font scale consumed via typography roles
- font.weight.bold : font scale consumed via typography roles
- font.weight.medium : font scale consumed via typography roles
- font.weight.regular : font scale consumed via typography roles
- font.weight.semibold : font scale consumed via typography roles
- palette.black-alpha.16 : palette primitive (by design)
- palette.black-alpha.50 : palette primitive (by design)
- palette.black-alpha.52 : palette primitive (by design)
- palette.black-alpha.64 : palette primitive (by design)
- palette.blue.50 : palette primitive (by design)
- palette.blue.500 : palette primitive (by design)
- palette.blue.600 : palette primitive (by design)
- palette.blue.dark-deep : palette primitive (by design)
- palette.blue.dark-strong : palette primitive (by design)
- palette.blue.dark-subtle : palette primitive (by design)
- palette.cyan.50 : palette primitive (by design)
- palette.cyan.500 : palette primitive (by design)
- palette.cyan.600 : palette primitive (by design)
- palette.cyan.dark-deep : palette primitive (by design)
- palette.cyan.dark-strong : palette primitive (by design)
- palette.cyan.dark-subtle : palette primitive (by design)
- palette.gray-dark.0 : palette primitive (by design)
- palette.gray-dark.100 : palette primitive (by design)
- palette.gray-dark.150 : palette primitive (by design)
- palette.gray-dark.300 : palette primitive (by design)
- palette.gray-dark.350 : palette primitive (by design)
- palette.gray-dark.400 : palette primitive (by design)
- palette.gray-dark.50 : palette primitive (by design)
- palette.gray-dark.500 : palette primitive (by design)
- palette.gray-dark.600 : palette primitive (by design)
- palette.gray-dark.700 : palette primitive (by design)
- palette.gray-dark.800 : palette primitive (by design)
- palette.gray-dark.900 : palette primitive (by design)
- palette.gray.0 : palette primitive (by design)
- palette.gray.100 : palette primitive (by design)
- palette.gray.150 : palette primitive (by design)
- palette.gray.200 : palette primitive (by design)
- palette.gray.300 : palette primitive (by design)
- palette.gray.50 : palette primitive (by design)
- palette.gray.500 : palette primitive (by design)
- palette.gray.550 : palette primitive (by design)
- palette.gray.600 : palette primitive (by design)
- palette.gray.700 : palette primitive (by design)
- palette.gray.800 : palette primitive (by design)
- palette.gray.900 : palette primitive (by design)
- palette.green.50 : palette primitive (by design)
- palette.green.700 : palette primitive (by design)
- palette.green.dark-bg : palette primitive (by design)
- palette.green.dark-fg : palette primitive (by design)
- palette.indigo.50 : palette primitive (by design)
- palette.indigo.700 : palette primitive (by design)
- palette.indigo.dark-bg : palette primitive (by design)
- palette.indigo.dark-fg : palette primitive (by design)
- palette.ink.dark : palette primitive (by design)
- palette.orange.50 : palette primitive (by design)
- palette.orange.700 : palette primitive (by design)
- palette.orange.dark-bg : palette primitive (by design)
- palette.orange.dark-fg : palette primitive (by design)
- palette.purple.50 : palette primitive (by design)
- palette.purple.700 : palette primitive (by design)
- palette.purple.dark-bg : palette primitive (by design)
- palette.purple.dark-fg : palette primitive (by design)
- palette.red.50 : palette primitive (by design)
- palette.red.700 : palette primitive (by design)
- palette.red.dark-bg : palette primitive (by design)
- palette.red.dark-fg : palette primitive (by design)
- palette.red.dark-on-solid : palette primitive (by design)
- palette.red.dark-solid : palette primitive (by design)
- palette.teal.50 : palette primitive (by design)
- palette.teal.500 : palette primitive (by design)
- palette.teal.600 : palette primitive (by design)
- palette.teal.dark-deep : palette primitive (by design)
- palette.teal.dark-strong : palette primitive (by design)
- palette.teal.dark-subtle : palette primitive (by design)
- shadow.overlay-dark : intermediate alias (shadow.overlay is exported)
- shadow.overlay-light : intermediate alias (shadow.overlay is exported)
- size.control-comfortable : consumed via layout.* (control-height/list-row-min) only
- size.control-compact : consumed via layout.* (control-height/list-row-min) only
- size.row-comfortable : consumed via layout.* (control-height/list-row-min) only
- size.row-compact : consumed via layout.* (control-height/list-row-min) only
- typography.body.fontFamily : typography.fontFamily not exported per role
- typography.content-title.fontFamily : typography.fontFamily not exported per role
- typography.key-value.fontFamily : typography.fontFamily not exported per role
- typography.label.fontFamily : typography.fontFamily not exported per role
- typography.meta.fontFamily : typography.fontFamily not exported per role
- typography.page-title.fontFamily : typography.fontFamily not exported per role
- typography.reading.fontFamily : typography.fontFamily not exported per role
- typography.section-title.fontFamily : typography.fontFamily not exported per role
- typography.supporting.fontFamily : typography.fontFamily not exported per role

## Foundation radius/space vs :root (direct check)
- radius.badge 6px vs --radius-badge=6px : OK
- radius.card 16px vs --radius-card=16px : OK
- radius.control 10px vs --radius-control=10px : OK
- radius.full 999px vs --radius-full=999px : OK
- radius.inset 12px vs --radius-inset=12px : OK
- radius.sheet 24px vs --radius-sheet=24px : OK
- space.12 12px vs --space-12=12px : OK
- space.16 16px vs --space-16=16px : OK
- space.20 20px vs --space-20=20px : OK
- space.24 24px vs --space-24=24px : OK
- space.32 32px vs --space-32=32px : OK
- space.4 4px vs --space-4=4px : OK
- space.40 40px vs --space-40=40px : OK
- space.48 48px vs --space-48=48px : OK
- space.8 8px vs --space-8=8px : OK

## color.status.neutral alias check

- light raw: fg={color.text.secondary} bg={color.surface.control} : OK
- dark raw: fg={color.text.secondary} bg={color.surface.control} : OK
- finance/light/comfortable fg: resolved={'colorSpace': 'srgb', 'components': [0.3059, 0.349, 0.4078], 'hex': '#4e5968'} target(color.text.secondary)={'colorSpace': 'srgb', 'components': [0.3059, 0.349, 0.4078], 'hex': '#4e5968'} css=#4e5968 : OK
- finance/light/comfortable bg: resolved={'colorSpace': 'srgb', 'components': [0.9137, 0.9255, 0.9373], 'hex': '#e9ecef'} target(color.surface.control)={'colorSpace': 'srgb', 'components': [0.9137, 0.9255, 0.9373], 'hex': '#e9ecef'} css=#e9ecef : OK
- finance/dark/comfortable fg: resolved={'colorSpace': 'srgb', 'components': [0.7059, 0.7373, 0.7725], 'hex': '#b4bcc5'} target(color.text.secondary)={'colorSpace': 'srgb', 'components': [0.7059, 0.7373, 0.7725], 'hex': '#b4bcc5'} css=#b4bcc5 : OK
- finance/dark/comfortable bg: resolved={'colorSpace': 'srgb', 'components': [0.1647, 0.1843, 0.2078], 'hex': '#2a2f35'} target(color.surface.control)={'colorSpace': 'srgb', 'components': [0.1647, 0.1843, 0.2078], 'hex': '#2a2f35'} css=#2a2f35 : OK
- carelog-b/light/compact fg: resolved={'colorSpace': 'srgb', 'components': [0.3059, 0.349, 0.4078], 'hex': '#4e5968'} target(color.text.secondary)={'colorSpace': 'srgb', 'components': [0.3059, 0.349, 0.4078], 'hex': '#4e5968'} css=#4e5968 : OK
- carelog-b/light/compact bg: resolved={'colorSpace': 'srgb', 'components': [0.9137, 0.9255, 0.9373], 'hex': '#e9ecef'} target(color.surface.control)={'colorSpace': 'srgb', 'components': [0.9137, 0.9255, 0.9373], 'hex': '#e9ecef'} css=#e9ecef : OK
- carelog-b/dark/compact fg: resolved={'colorSpace': 'srgb', 'components': [0.7059, 0.7373, 0.7725], 'hex': '#b4bcc5'} target(color.text.secondary)={'colorSpace': 'srgb', 'components': [0.7059, 0.7373, 0.7725], 'hex': '#b4bcc5'} css=#b4bcc5 : OK
- carelog-b/dark/compact bg: resolved={'colorSpace': 'srgb', 'components': [0.1647, 0.1843, 0.2078], 'hex': '#2a2f35'} target(color.surface.control)={'colorSpace': 'srgb', 'components': [0.1647, 0.1843, 0.2078], 'hex': '#2a2f35'} css=#2a2f35 : OK
- carelog-a/light/compact (cmp) fg: resolved={'colorSpace': 'srgb', 'components': [0.3059, 0.349, 0.4078], 'hex': '#4e5968'} target(color.text.secondary)={'colorSpace': 'srgb', 'components': [0.3059, 0.349, 0.4078], 'hex': '#4e5968'} css=#4e5968 : OK
- carelog-a/light/compact (cmp) bg: resolved={'colorSpace': 'srgb', 'components': [0.9137, 0.9255, 0.9373], 'hex': '#e9ecef'} target(color.surface.control)={'colorSpace': 'srgb', 'components': [0.9137, 0.9255, 0.9373], 'hex': '#e9ecef'} css=#e9ecef : OK
- carelog-a/dark/compact (cmp) fg: resolved={'colorSpace': 'srgb', 'components': [0.7059, 0.7373, 0.7725], 'hex': '#b4bcc5'} target(color.text.secondary)={'colorSpace': 'srgb', 'components': [0.7059, 0.7373, 0.7725], 'hex': '#b4bcc5'} css=#b4bcc5 : OK
- carelog-a/dark/compact (cmp) bg: resolved={'colorSpace': 'srgb', 'components': [0.1647, 0.1843, 0.2078], 'hex': '#2a2f35'} target(color.surface.control)={'colorSpace': 'srgb', 'components': [0.1647, 0.1843, 0.2078], 'hex': '#2a2f35'} css=#2a2f35 : OK
- devai/light/comfortable fg: resolved={'colorSpace': 'srgb', 'components': [0.3059, 0.349, 0.4078], 'hex': '#4e5968'} target(color.text.secondary)={'colorSpace': 'srgb', 'components': [0.3059, 0.349, 0.4078], 'hex': '#4e5968'} css=#4e5968 : OK
- devai/light/comfortable bg: resolved={'colorSpace': 'srgb', 'components': [0.9137, 0.9255, 0.9373], 'hex': '#e9ecef'} target(color.surface.control)={'colorSpace': 'srgb', 'components': [0.9137, 0.9255, 0.9373], 'hex': '#e9ecef'} css=#e9ecef : OK
- devai/dark/comfortable fg: resolved={'colorSpace': 'srgb', 'components': [0.7059, 0.7373, 0.7725], 'hex': '#b4bcc5'} target(color.text.secondary)={'colorSpace': 'srgb', 'components': [0.7059, 0.7373, 0.7725], 'hex': '#b4bcc5'} css=#b4bcc5 : OK
- devai/dark/comfortable bg: resolved={'colorSpace': 'srgb', 'components': [0.1647, 0.1843, 0.2078], 'hex': '#2a2f35'} target(color.surface.control)={'colorSpace': 'srgb', 'components': [0.1647, 0.1843, 0.2078], 'hex': '#2a2f35'} css=#2a2f35 : OK
- alias result: PASS

## Typography weight / tracking (added: 9 roles x 6 combos)

| combo | role | fontWeight DTCG | --type-*-weight | letterSpacing DTCG | --type-*-tracking | result |
|---|---|---|---|---|---|---|
| finance/light/comfortable | page-title | 700 | 700 | -0.48 px | -0.48px | PASS |
| finance/light/comfortable | section-title | 700 | 700 | -0.18 px | -0.18px | PASS |
| finance/light/comfortable | content-title | 600 | 600 | 0 px | 0px | PASS |
| finance/light/comfortable | key-value | 700 | 700 | -0.22 px | -0.22px | PASS |
| finance/light/comfortable | body | 400 | 400 | 0 px | 0px | PASS |
| finance/light/comfortable | reading | 400 | 400 | 0 px | 0px | PASS |
| finance/light/comfortable | supporting | 400 | 400 | 0 px | 0px | PASS |
| finance/light/comfortable | meta | 400 | 400 | 0 px | 0px | PASS |
| finance/light/comfortable | label | 600 | 600 | 0 px | 0px | PASS |
| finance/dark/comfortable | page-title | 700 | 700 | -0.48 px | -0.48px | PASS |
| finance/dark/comfortable | section-title | 700 | 700 | -0.18 px | -0.18px | PASS |
| finance/dark/comfortable | content-title | 600 | 600 | 0 px | 0px | PASS |
| finance/dark/comfortable | key-value | 700 | 700 | -0.22 px | -0.22px | PASS |
| finance/dark/comfortable | body | 400 | 400 | 0 px | 0px | PASS |
| finance/dark/comfortable | reading | 400 | 400 | 0 px | 0px | PASS |
| finance/dark/comfortable | supporting | 400 | 400 | 0 px | 0px | PASS |
| finance/dark/comfortable | meta | 400 | 400 | 0 px | 0px | PASS |
| finance/dark/comfortable | label | 600 | 600 | 0 px | 0px | PASS |
| carelog-b/light/compact | page-title | 700 | 700 | -0.44 px | -0.44px | PASS |
| carelog-b/light/compact | section-title | 700 | 700 | -0.18 px | -0.18px | PASS |
| carelog-b/light/compact | content-title | 600 | 600 | 0 px | 0px | PASS |
| carelog-b/light/compact | key-value | 700 | 700 | -0.2 px | -0.2px | PASS |
| carelog-b/light/compact | body | 400 | 400 | 0 px | 0px | PASS |
| carelog-b/light/compact | reading | 400 | 400 | 0 px | 0px | PASS |
| carelog-b/light/compact | supporting | 400 | 400 | 0 px | 0px | PASS |
| carelog-b/light/compact | meta | 400 | 400 | 0 px | 0px | PASS |
| carelog-b/light/compact | label | 600 | 600 | 0 px | 0px | PASS |
| carelog-b/dark/compact | page-title | 700 | 700 | -0.44 px | -0.44px | PASS |
| carelog-b/dark/compact | section-title | 700 | 700 | -0.18 px | -0.18px | PASS |
| carelog-b/dark/compact | content-title | 600 | 600 | 0 px | 0px | PASS |
| carelog-b/dark/compact | key-value | 700 | 700 | -0.2 px | -0.2px | PASS |
| carelog-b/dark/compact | body | 400 | 400 | 0 px | 0px | PASS |
| carelog-b/dark/compact | reading | 400 | 400 | 0 px | 0px | PASS |
| carelog-b/dark/compact | supporting | 400 | 400 | 0 px | 0px | PASS |
| carelog-b/dark/compact | meta | 400 | 400 | 0 px | 0px | PASS |
| carelog-b/dark/compact | label | 600 | 600 | 0 px | 0px | PASS |
| carelog-a/light/compact (cmp) | page-title | 700 | 700 | -0.44 px | -0.44px | PASS |
| carelog-a/light/compact (cmp) | section-title | 700 | 700 | -0.18 px | -0.18px | PASS |
| carelog-a/light/compact (cmp) | content-title | 600 | 600 | 0 px | 0px | PASS |
| carelog-a/light/compact (cmp) | key-value | 700 | 700 | -0.2 px | -0.2px | PASS |
| carelog-a/light/compact (cmp) | body | 400 | 400 | 0 px | 0px | PASS |
| carelog-a/light/compact (cmp) | reading | 400 | 400 | 0 px | 0px | PASS |
| carelog-a/light/compact (cmp) | supporting | 400 | 400 | 0 px | 0px | PASS |
| carelog-a/light/compact (cmp) | meta | 400 | 400 | 0 px | 0px | PASS |
| carelog-a/light/compact (cmp) | label | 600 | 600 | 0 px | 0px | PASS |
| carelog-a/dark/compact (cmp) | page-title | 700 | 700 | -0.44 px | -0.44px | PASS |
| carelog-a/dark/compact (cmp) | section-title | 700 | 700 | -0.18 px | -0.18px | PASS |
| carelog-a/dark/compact (cmp) | content-title | 600 | 600 | 0 px | 0px | PASS |
| carelog-a/dark/compact (cmp) | key-value | 700 | 700 | -0.2 px | -0.2px | PASS |
| carelog-a/dark/compact (cmp) | body | 400 | 400 | 0 px | 0px | PASS |
| carelog-a/dark/compact (cmp) | reading | 400 | 400 | 0 px | 0px | PASS |
| carelog-a/dark/compact (cmp) | supporting | 400 | 400 | 0 px | 0px | PASS |
| carelog-a/dark/compact (cmp) | meta | 400 | 400 | 0 px | 0px | PASS |
| carelog-a/dark/compact (cmp) | label | 600 | 600 | 0 px | 0px | PASS |
| devai/light/comfortable | page-title | 700 | 700 | -0.48 px | -0.48px | PASS |
| devai/light/comfortable | section-title | 700 | 700 | -0.18 px | -0.18px | PASS |
| devai/light/comfortable | content-title | 600 | 600 | 0 px | 0px | PASS |
| devai/light/comfortable | key-value | 700 | 700 | -0.22 px | -0.22px | PASS |
| devai/light/comfortable | body | 400 | 400 | 0 px | 0px | PASS |
| devai/light/comfortable | reading | 400 | 400 | 0 px | 0px | PASS |
| devai/light/comfortable | supporting | 400 | 400 | 0 px | 0px | PASS |
| devai/light/comfortable | meta | 400 | 400 | 0 px | 0px | PASS |
| devai/light/comfortable | label | 600 | 600 | 0 px | 0px | PASS |
| devai/dark/comfortable | page-title | 700 | 700 | -0.48 px | -0.48px | PASS |
| devai/dark/comfortable | section-title | 700 | 700 | -0.18 px | -0.18px | PASS |
| devai/dark/comfortable | content-title | 600 | 600 | 0 px | 0px | PASS |
| devai/dark/comfortable | key-value | 700 | 700 | -0.22 px | -0.22px | PASS |
| devai/dark/comfortable | body | 400 | 400 | 0 px | 0px | PASS |
| devai/dark/comfortable | reading | 400 | 400 | 0 px | 0px | PASS |
| devai/dark/comfortable | supporting | 400 | 400 | 0 px | 0px | PASS |
| devai/dark/comfortable | meta | 400 | 400 | 0 px | 0px | PASS |
| devai/dark/comfortable | label | 600 | 600 | 0 px | 0px | PASS |

### letterSpacing unit scan (tokens/*.json)
- letterSpacing nodes scanned: 18
- non-px / em occurrences: 0
