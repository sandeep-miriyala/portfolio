"""
Headless Blender (bpy as a Python module — no GUI) script that models the portfolio's hero
centerpiece: a faceted low-poly gem with a tilted ring around it, and exports it as a .glb for
three.js to load. Run with: python3 -I make_gem.py

Kept deliberately low-poly (flat-shaded, no subdivision surface) to match the site's existing
"quiet wireframe accent" aesthetic and keep the exported file tiny.
"""
import bpy
import math
import os

OUT_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "out", "gem.glb")

# Start from a clean scene — the default cube/camera/light aren't wanted in the export.
bpy.ops.wm.read_factory_settings(use_empty=True)

# --- Gem: a faceted icosphere, slightly flattened on Y so it reads as a cut gem rather than a
# perfectly round ball. subdivisions=1 keeps it low-poly (42 verts / 80 tris at the base level).
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=1.6, location=(0, 0, 0))
gem = bpy.context.active_object
gem.name = "Gem"
gem.scale = (1.0, 0.82, 1.0)
bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
# Flat shading (no auto-smooth) — every facet stays a distinct flat triangle, matching the
# faceted-gem look rather than a smooth sphere.
for poly in gem.data.polygons:
    poly.use_smooth = False

# --- Ring: a thin torus tilted at an angle through the gem, like an orbit/halo around it.
bpy.ops.mesh.primitive_torus_add(
    major_radius=2.25, minor_radius=0.085, major_segments=28, minor_segments=8, location=(0, 0, 0)
)
ring = bpy.context.active_object
ring.name = "Ring"
ring.rotation_euler = (math.radians(68), math.radians(18), 0)
bpy.ops.object.transform_apply(location=False, rotation=True, scale=False)
for poly in ring.data.polygons:
    poly.use_smooth = False

# A single simple material on each (three.js overrides this with a theme-colored wireframe
# material at runtime, but a real material keeps the file valid/viewable on its own too).
mat = bpy.data.materials.new(name="GemAccent")
mat.use_nodes = True
bsdf = mat.node_tree.nodes.get("Principled BSDF")
if bsdf:
    bsdf.inputs["Base Color"].default_value = (0.22, 0.19, 0.64, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.35
gem.data.materials.append(mat)
ring.data.materials.append(mat)

# Join into one object so the loader deals with a single mesh.
bpy.ops.object.select_all(action="DESELECT")
gem.select_set(True)
ring.select_set(True)
bpy.context.view_layer.objects.active = gem
bpy.ops.object.join()
gem.name = "PortfolioGem"

os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
bpy.ops.export_scene.gltf(filepath=OUT_PATH, export_format="GLB", use_selection=False)
print("Exported:", OUT_PATH, os.path.getsize(OUT_PATH), "bytes")
