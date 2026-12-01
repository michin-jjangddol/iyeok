# Three.js r170

Vendored from `three@0.170.0` on jsDelivr so the new scene does not depend on a runtime CDN request.

- `three.module.js`: upstream `build/three.module.js`
- `OrbitControls.js`: upstream `examples/jsm/controls/OrbitControls.js`; only its `three` import was changed to `./three.module.js`.
- `LICENSE`: upstream MIT license. The project's application code remains under its existing license.
