# munazat.github.io

My portfolio site: **https://munazat.github.io/**

It is a static page with no build step: `index.html`, `styles.css` and `main.js`. The hero animation is three.js, loaded from a CDN. As you scroll, a cloud of scattered points comes together into a soft pastel globe. Every number on the page links to the file in the project repo it comes from.

## Run it locally

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Notes

- If your system asks for reduced motion, the page drops the scroll animations and shows the final state.
- If WebGL is not available, a soft SVG drawing stands in for the 3D globe.
