# Hero lobby source

`room.py` builds the lobby on the home page in Blender 5.3 and bakes its light into textures. `pack.py` turns the result into the files in `public/hero/lobby`.

The work folder needs an `assets` folder with these free (CC0) downloads from polyhaven.com, one folder each: `ceramic_vase_01`, `ceramic_vase_02`, `ceramic_vase_04`, `brass_vase_01`, `brass_vase_03`, `book_encyclopedia_set_01` (glTF, saved as `m.gltf`), `oak_veneer_01` (`Diffuse.jpg`), and the `chinese_garden` HDRI saved as `garden.hdr`.

```
blender -b -P room.py -- <work> preview <work>/poster.png 200 100   # still.webp
blender -b -P room.py -- <work> phone <work>/phone.png 160 100      # phone.webp
blender -b -P room.py -- <work> garden <work>/garden.png            # view outside the windows
blender -b -P room.py -- <work> bake <work>/bkf 1                   # textures and model
blender -b -P room.py -- <work> finish <work>/bkf <work>/bkf        # denoise and tone
npx gltf-transform optimize <work>/bkf/lobby-raw.glb public/hero/lobby/lobby.glb --compress meshopt --texture-compress false --simplify false --join false --flatten false --instance false --palette false
python touch.py <work> bkf                                           # small repairs at the foot of the lift
python pack.py <work> public/hero/lobby bkf
python tools/hero-lobby/stamp.py                                    # from the project root: new version number for the files
```

Browsers keep these files for a day, so always run `stamp.py` after changing any of them, stills included. Without it, visitors can get old and new files mixed together.

If the camera or the lift moves, update the matching numbers in `src/components/hero/lobby-camera.ts` (the bake writes them to `lobby.json`).
