# PPTX embedded fonts

These full, unsub-setted fonts are used for editable PPTX export; the website keeps its existing font subsets. Regular and bold instances were made from the Google Fonts variable sources using fontTools varLib.instancer with `--update-name-table`, then encoded as WOFF:
- Noto Sans TC: source git blob 82943579ad39c281212df8f14ac999824694a6ab, wght=400/700.
- Inter: source git blob 047c92f6e2212473dc436020afed689527076d44, wght=400/700, opsz=14.
- Noto Sans Mono: source git blob 07ecc66508b893f34f09d20951039ac9c136f3b5, wght=400/700, wdth=100.

The fonts are licensed under the SIL Open Font License; see the three accompanying license files. The exporter packages them in the PPTX so that it does not depend on a CDN or fonts installed on the build machine.
