"""
Build the mansion greybox in Unreal Engine 5 from layout.json (made by map/build.js).

Before the first run (once per project):
  1. Edit > Plugins: enable "Python Editor Script Plugin" and "Geometry Script". Restart the editor.
  2. File > New Level > Basic (or Empty Level). Save it, e.g. /Game/Maps/Mansion.

Run:
  Tools > Execute Python Script... > pick this file (layout.json must sit next to it).

What it makes (all in the Outliner folder "MansionBlockout", tagged "MansionBlockout"):
  floors, ceilings and glass roofs (Geometry Script, or box strips if that plugin is off),
  walls, door frames, windows, railings, stairs, placeholder props, vents, room lights,
  player start, post process volume, and sky/sun if the level has none.
  Door leaves, vent hatches and light switches are Movable and attached to a "Hinge_" TargetPoint at their hinge:
  rotate the hinge in a Blueprint to open them. Terrace gate panels also carry a "Fold0".."Fold3" tag (folding gate, stands open). Small props carry the tag "MorphableProp".
  The valley is a separate model (map/out/valley.glb) or the heightmap Landscape, so it can be culled indoors.
  Water, fire, flames and steam are not geometry (players pass through them): each is an "EffectSpot" marker (Outliner folder Effects)
  for a Niagara system or a water body; the empty pool's basin and water level are in layout.json "pool". Tree canopies have no collision.
Running it again deletes what it built last time and builds fresh. Nothing else is touched.
Units: layout is metres; Unreal uses centimetres (x100).
"""
import json
import math
import os

import unreal

HERE = os.path.dirname(os.path.abspath(__file__)) if "__file__" in globals() else ""
LAYOUT_PATH = os.path.join(HERE, "layout.json")  # change this if you moved layout.json
ASSET_DIR = "/Game/MansionBlockout"
OUTLINER = "MansionBlockout"
TAG = "MansionBlockout"
MORPH_TAG = "MorphableProp"  # small props survivors can turn into (layout.json: "morph": true)
CM = 100.0
USE_GEOMETRY_SCRIPT = True  # False = floors/ceilings as box strips only
ADD_SKY = True              # sun + sky light so the glass roofs get daylight

SHAPES = {
    "cube": "/Engine/BasicShapes/Cube.Cube",
    "cylinder": "/Engine/BasicShapes/Cylinder.Cylinder",
    "sphere": "/Engine/BasicShapes/Sphere.Sphere",
    "cone": "/Engine/BasicShapes/Cone.Cone",
}

eas = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
asset_tools = unreal.AssetToolsHelpers.get_asset_tools()
EAL = unreal.EditorAssetLibrary
MEL = unreal.MaterialEditingLibrary


def log(msg):
    unreal.log("[Mansion] " + msg)


def warn(msg):
    unreal.log_warning("[Mansion] " + msg)


# ---------- colours ----------
def _lin(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def hex_rgb(h):
    h = h.lstrip("#")
    return [int(h[i:i + 2], 16) for i in (0, 2, 4)]


def linear_color(h):
    r, g, b = hex_rgb(h)
    return unreal.LinearColor(_lin(r / 255), _lin(g / 255), _lin(b / 255), 1.0)


def fcolor(h):
    r, g, b = hex_rgb(h)
    return unreal.Color(r=r, g=g, b=b, a=255)


# ---------- materials ----------
def get_or_create(name, cls, factory):
    path = "{}/Materials/{}".format(ASSET_DIR, name)
    if EAL.does_asset_exist(path):
        return EAL.load_asset(path), False
    return asset_tools.create_asset(name, ASSET_DIR + "/Materials", cls, factory), True


def master_material(name, translucent):
    m, new = get_or_create(name, unreal.Material, unreal.MaterialFactoryNew())
    if not new:
        return m
    m.set_editor_property("two_sided", True)
    if translucent:
        m.set_editor_property("blend_mode", unreal.BlendMode.BLEND_TRANSLUCENT)
    color = MEL.create_material_expression(m, unreal.MaterialExpressionVectorParameter, -700, -100)
    color.set_editor_property("parameter_name", "Color")
    color.set_editor_property("default_value", unreal.LinearColor(0.5, 0.5, 0.5, 1.0))
    MEL.connect_material_property(color, "", unreal.MaterialProperty.MP_BASE_COLOR)
    glow = MEL.create_material_expression(m, unreal.MaterialExpressionScalarParameter, -700, 150)
    glow.set_editor_property("parameter_name", "Glow")
    glow.set_editor_property("default_value", 0.0)
    mul = MEL.create_material_expression(m, unreal.MaterialExpressionMultiply, -400, 150)
    MEL.connect_material_expressions(color, "", mul, "A")
    MEL.connect_material_expressions(glow, "", mul, "B")
    MEL.connect_material_property(mul, "", unreal.MaterialProperty.MP_EMISSIVE_COLOR)
    rough = MEL.create_material_expression(m, unreal.MaterialExpressionConstant, -400, 320)
    rough.set_editor_property("r", 0.6)
    MEL.connect_material_property(rough, "", unreal.MaterialProperty.MP_ROUGHNESS)
    if translucent:
        op = MEL.create_material_expression(m, unreal.MaterialExpressionScalarParameter, -700, 420)
        op.set_editor_property("parameter_name", "Opacity")
        op.set_editor_property("default_value", 0.3)
        MEL.connect_material_property(op, "", unreal.MaterialProperty.MP_OPACITY)
    MEL.recompile_material(m)
    EAL.save_loaded_asset(m)
    return m


def build_materials(specs):
    opaque = master_material("M_Blockout", False)
    glass = master_material("M_BlockoutGlass", True)
    out = {}
    for name, spec in specs.items():
        mi, _ = get_or_create("MI_" + name, unreal.MaterialInstanceConstant, unreal.MaterialInstanceConstantFactoryNew())
        MEL.set_material_instance_parent(mi, glass if "opacity" in spec else opaque)
        MEL.set_material_instance_vector_parameter_value(mi, "Color", linear_color(spec["color"]))
        MEL.set_material_instance_scalar_parameter_value(mi, "Glow", float(spec.get("glow", 0)) * 2.0)
        if "opacity" in spec:
            MEL.set_material_instance_scalar_parameter_value(mi, "Opacity", float(spec["opacity"]))
        MEL.update_material_instance(mi)
        EAL.save_loaded_asset(mi)
        out[name] = mi
    return out


# ---------- actors ----------
def finish(actor, label, folder):
    actor.set_actor_label(label)
    try:
        actor.set_folder_path("{}/{}".format(OUTLINER, folder))
    except Exception:
        pass
    actor.set_editor_property("tags", [unreal.Name(TAG)])
    return actor


def clear_previous():
    n = 0
    for a in eas.get_all_level_actors():
        if TAG in [str(t) for t in a.get_editor_property("tags")]:
            eas.destroy_actor(a)
            n += 1
    if n:
        log("removed {} actors from the last build".format(n))


_shape_assets = {}


def shape_asset(name):
    if name not in _shape_assets:
        _shape_assets[name] = unreal.load_asset(SHAPES[name])
    return _shape_assets[name]


def spawn_shape(d, mats):
    x, y, z = d["pos"]
    sx, sy, sz = d["size"]
    a = eas.spawn_actor_from_object(shape_asset(d["shape"]), unreal.Vector(x * CM, y * CM, z * CM),
                                    unreal.Rotator(roll=0.0, pitch=float(d.get("pitch", 0)), yaw=float(d["yaw"])))  # map axes = Unreal axes
    a.set_actor_scale3d(unreal.Vector(sx, sy, sz))  # basic shapes are 1 m, so scale = size in metres
    a.static_mesh_component.set_material(0, mats[d["mat"]])
    if d.get("collide") is False:
        a.static_mesh_component.set_collision_profile_name("NoCollision")  # v6.7: seen, not bumped into (tree canopies)
    finish(a, d["name"], d["folder"])
    tags = list(a.get_editor_property("tags"))
    if d.get("morph"):
        tags.append(unreal.Name(MORPH_TAG))  # a small prop a survivor can turn into
    if d.get("painting"):
        tags += [unreal.Name("Painting"), unreal.Name(d["painting"])]  # a canvas placeholder: drop the art material on it (UVs fill 0-1)
    if d.get("swap"):
        tags.append(unreal.Name("SwapPlaceholder"))  # v6.5: a placeholder statue; BP_ArtSocket hides it when a real statue is set on its socket
    if d.get("movable") and d.get("hinge"):
        # doors, vent hatches and switches: a Movable part attached to a hinge point, so a Blueprint can rotate the hinge
        hx, hy, hz = d["hinge"]
        hinge = eas.spawn_actor_from_class(unreal.TargetPoint, unreal.Vector(hx * CM, hy * CM, hz * CM))
        finish(hinge, "Hinge_" + d["name"], d["folder"])
        hinge.set_editor_property("tags", [unreal.Name(TAG), unreal.Name("Hinge"), unreal.Name(d["movable"])])
        try:
            hinge.root_component.set_mobility(unreal.ComponentMobility.MOVABLE)
            a.static_mesh_component.set_mobility(unreal.ComponentMobility.MOVABLE)
        except Exception:
            pass
        a.attach_to_actor(hinge, "", unreal.AttachmentRule.KEEP_WORLD, unreal.AttachmentRule.KEEP_WORLD, unreal.AttachmentRule.KEEP_WORLD, False)
        tags.append(unreal.Name(d["movable"]))
        if d.get("fold") is not None:
            # a folding terrace gate: 4 panels per leaf (Fold0 at the post .. Fold3), standing folded open; a Blueprint unfolds them to close the stair
            tags.append(unreal.Name("Fold%d" % d["fold"]))
    a.set_editor_property("tags", tags)
    return a


def signed_area(poly):
    return sum(poly[i][0] * poly[(i + 1) % len(poly)][1] - poly[(i + 1) % len(poly)][0] * poly[i][1] for i in range(len(poly))) / 2


def set_collision(comp):
    for prop, val in (("collision_type", unreal.CollisionTraceFlag.CTF_USE_COMPLEX_AS_SIMPLE), ("enable_complex_collision", True)):
        try:
            comp.set_editor_property(prop, val)
        except Exception:
            pass
    try:
        comp.set_complex_as_simple_collision_enabled(True, True)
    except Exception:
        pass
    try:
        comp.set_collision_profile_name("BlockAll")
    except Exception:
        pass


def spawn_slab(s, mats, use_gs):
    folder = "Floors" if s["part"] == "Floor" else "Ceilings"
    label = "{}_{}".format(s["id"], s["part"])
    if use_gs and not s.get("holes"):  # slabs with holes (stair wells, the balcony void, the pool) use box strips so the holes stay open
        actor = None
        try:
            actor = eas.spawn_actor_from_class(unreal.DynamicMeshActor, unreal.Vector(0, 0, s["z0"] * CM))
            comp = actor.get_editor_property("dynamic_mesh_component")
            mesh = comp.get_dynamic_mesh()
            poly = s["poly"] if signed_area(s["poly"]) > 0 else list(reversed(s["poly"]))  # Geometry Script wants counter-clockwise
            verts = [unreal.Vector2D(p[0] * CM, p[1] * CM) for p in poly]
            unreal.GeometryScript_Primitives.append_simple_extrude_polygon(
                mesh, unreal.GeometryScriptPrimitiveOptions(), unreal.Transform(), verts,
                (s["z1"] - s["z0"]) * CM, 0, True, unreal.GeometryScriptPrimitiveOriginMode.BASE)
            comp.set_material(0, mats[s["mat"]])
            if s.get("collide") is False:
                comp.set_collision_profile_name("NoCollision")  # v6.7: a rug: you walk across it (the floor under it is the collision)
            else:
                set_collision(comp)
            finish(actor, label, folder)
            return True
        except Exception as e:
            warn("Geometry Script failed for {} ({}); using box strips".format(label, e))
            if actor:
                eas.destroy_actor(actor)
    for k, (x0, y0, x1, y1) in enumerate(s["strips"]):
        spawn_shape({"shape": "cube", "name": "{}_{}".format(label, k), "folder": folder,
                     "pos": [(x0 + x1) / 2, (y0 + y1) / 2, (s["z0"] + s["z1"]) / 2],
                     "size": [x1 - x0 + 0.01, y1 - y0 + 0.01, s["z1"] - s["z0"]], "yaw": 0, "mat": s["mat"], "collide": s.get("collide")}, mats)
    return False


def spawn_light(l):
    a = eas.spawn_actor_from_class(unreal.PointLight, unreal.Vector(l["x"] * CM, l["y"] * CM, l["z"] * CM))
    c = a.get_component_by_class(unreal.PointLightComponent)
    c.set_mobility(unreal.ComponentMobility.MOVABLE)  # Lumen lights everything dynamically
    c.set_editor_property("intensity_units", unreal.LightUnits.LUMENS)
    c.set_editor_property("intensity", float(l["lumens"]))
    c.set_editor_property("attenuation_radius", float(l["radius"]) * CM)
    c.set_editor_property("source_radius", 20.0)
    c.set_editor_property("light_color", fcolor(l["color"]))
    kind = l.get("kind")
    if kind in ("sconce", "fire", "beacon", "candle"):
        # many small lights: no shadows (cheap on the M4 Air); tagged so a Blueprint can flicker fires and pulse beacons
        c.set_editor_property("cast_shadows", False)
        a.tags = [unreal.Name(kind)]
    return finish(a, "Light_" + l["id"], "Lights/" + kind.capitalize() if kind else "Lights")


def spawn_socket(s):
    # an empty marker: SteamEmitter (a Niagara steam plume on the locomotive), FireLight (a flickering light), FountainEmitter (a small
    # Niagara water jet on the roof garden fountain), candle (a small flickering light on a floor candle stand), and (v6.5) statue: where
    # a real statue stands. A statue socket is at the statue's bottom centre and carries its turn and the biggest size that fits
    # (MaxBounds=w,d,h in metres); BP_ArtSocket scales a Fab statue (pivot at its bottom centre) to fit and hides the SwapPlaceholder.
    rot = unreal.Rotator(roll=0.0, pitch=0.0, yaw=float(s.get("facing", s.get("yaw", 0.0))))
    a = eas.spawn_actor_from_class(unreal.TargetPoint, unreal.Vector(s["at"][0] * CM, s["at"][1] * CM, s["at"][2] * CM), rot)
    folder = "Statues" if s["kind"] == "statue" else "Effects"
    finish(a, "Socket_" + s["name"], folder)
    tags = [unreal.Name(TAG), unreal.Name(s["kind"])]
    if s["kind"] == "statue":
        tags += [unreal.Name("StatueSocket"), unreal.Name("MaxBounds=" + ",".join(str(v) for v in s["maxBounds"]))]
    a.set_editor_property("tags", tags)   # after finish(), which sets the tags too
    return a


def spawn_effect(e):
    # v6.7: an empty marker where water, fire, a flame or steam goes (no geometry in the model: players pass through these). Tags:
    # EffectSpot + its kind (water, jet, fire, flame, candle, steam) + the old part's name; Size=w,d,h in metres. Put a Niagara system or
    # a water body here.
    x, y, z = e["at"]
    a = eas.spawn_actor_from_class(unreal.TargetPoint, unreal.Vector(x * CM, y * CM, z * CM))
    finish(a, "Effect_" + e["name"], "Effects")
    a.set_editor_property("tags", [unreal.Name(TAG), unreal.Name("EffectSpot"), unreal.Name(e["kind"]), unreal.Name(e["name"]),
                                   unreal.Name("Size=" + ",".join(str(v) for v in e["size"]))])
    return a


def spawn_room_label(room):
    try:
        xs = [p[0] for p in room["poly"]]
        ys = [p[1] for p in room["poly"]]
        a = eas.spawn_actor_from_class(unreal.TextRenderActor, unreal.Vector(
            sum(xs) / len(xs) * CM, sum(ys) / len(ys) * CM, room["floor"] * CM + 2),
            unreal.Rotator(roll=0.0, pitch=90.0, yaw=180.0))
        t = a.get_component_by_class(unreal.TextRenderComponent)
        t.set_text("{} {}".format(room["id"], room["name"]))
        t.set_editor_property("world_size", 60.0)
        t.set_editor_property("horizontal_alignment", unreal.HorizTextAligment.EHTA_CENTER)
        finish(a, "Label_" + room["id"], "Labels")
    except Exception as e:
        warn("room label skipped for {}: {}".format(room["id"], e))


def build_terrain(t, mats):
    """Mountains around the valley: a Geometry Script grid lifted to the heights in layout.json.
    For a real Unreal Landscape instead, import terrain_heightmap.png (see terrain_heightmap.json)."""
    actor = None
    try:
        n, cell = int(t["n"]), float(t["cell"])
        size = n * cell
        W = n + 1
        H = t["h"]

        def height(xm, ym):
            fx = min(max((xm - t["x0"]) / cell, 0.0), n - 1e-6)
            fy = min(max((ym - t["y0"]) / cell, 0.0), n - 1e-6)
            i, j = int(fx), int(fy)
            ax, ay = fx - i, fy - j
            h00, h10, h01, h11 = H[j * W + i], H[j * W + i + 1], H[(j + 1) * W + i], H[(j + 1) * W + i + 1]
            return (h00 * (1 - ax) + h10 * ax) * (1 - ay) + (h01 * (1 - ax) + h11 * ax) * ay

        actor = eas.spawn_actor_from_class(unreal.DynamicMeshActor, unreal.Vector(0, 0, 0))
        comp = actor.get_editor_property("dynamic_mesh_component")
        mesh = comp.get_dynamic_mesh()
        centre = unreal.Vector((t["x0"] + size / 2) * CM, (t["y0"] + size / 2) * CM, 0)
        unreal.GeometryScript_Primitives.append_rectangle_xy(
            mesh, unreal.GeometryScriptPrimitiveOptions(), unreal.Transform(location=centre), size * CM, size * CM, n, n)
        count = unreal.GeometryScript_MeshQueries.get_vertex_count(mesh)
        for vid in range(count):
            pos, valid = unreal.GeometryScript_MeshQueries.get_vertex_position(mesh, vid)
            if valid:
                z = height(pos.x / CM, pos.y / CM) * CM
                unreal.GeometryScript_MeshBasicEdits.set_vertex_position(mesh, vid, unreal.Vector(pos.x, pos.y, z))
        try:
            unreal.GeometryScript_Normals.recompute_normals(mesh, unreal.GeometryScriptCalculateNormalsOptions())
        except Exception:
            pass
        comp.set_material(0, mats["terrain"])
        set_collision(comp)
        finish(actor, "Terrain_Mountains", "Terrain")
        log("mountains built ({} x {} m)".format(int(size), int(size)))
    except Exception as e:
        warn("mountains skipped ({}). Import ue5/terrain_heightmap.png as a Landscape instead.".format(e))
        if actor:
            eas.destroy_actor(actor)


def ensure_environment(bounds):
    centre = unreal.Vector((bounds["x0"] + bounds["x1"]) / 2 * CM, (bounds["y0"] + bounds["y1"]) / 2 * CM, 0)
    existing = eas.get_all_level_actors()
    if ADD_SKY:
        for name, cls in (("Sun", unreal.DirectionalLight), ("SkyLight", unreal.SkyLight), ("SkyAtmosphere", unreal.SkyAtmosphere), ("HeightFog", unreal.ExponentialHeightFog)):
            if any(isinstance(a, cls) for a in existing):
                continue
            a = eas.spawn_actor_from_class(cls, centre + unreal.Vector(0, 0, 3000))
            if cls is unreal.DirectionalLight:
                a.set_actor_rotation(unreal.Rotator(roll=0.0, pitch=-55.0, yaw=35.0), False)
                try:
                    a.get_component_by_class(unreal.DirectionalLightComponent).set_editor_property("atmosphere_sun_light", True)
                except Exception:
                    pass
            if cls is unreal.SkyLight:
                try:
                    sc = a.get_component_by_class(unreal.SkyLightComponent)
                    sc.set_mobility(unreal.ComponentMobility.MOVABLE)
                    sc.set_editor_property("real_time_capture", True)
                except Exception:
                    pass
            finish(a, name, "Environment")
    ppv = eas.spawn_actor_from_class(unreal.PostProcessVolume, centre)
    ppv.set_editor_property("unbound", True)
    finish(ppv, "PostProcess_Mansion", "Environment")


def main():
    if not os.path.isfile(LAYOUT_PATH):
        unreal.log_error("[Mansion] layout.json not found at {}. Run 'node map/build.js' and keep it next to this script.".format(LAYOUT_PATH))
        return
    with open(LAYOUT_PATH, "r") as f:
        data = json.load(f)
    specs = dict(data["materials"])
    for k, v in data["roomColors"].items():
        specs[k] = {"color": v}

    use_gs = USE_GEOMETRY_SCRIPT and hasattr(unreal, "GeometryScript_Primitives") and hasattr(unreal, "DynamicMeshActor")
    if USE_GEOMETRY_SCRIPT and not use_gs:
        warn("Geometry Script plugin not found: floors and ceilings will be box strips. Enable it in Edit > Plugins for exact shapes.")

    total = len(data["slabs"]) + len(data["meshes"]) + len(data["lights"]) + len(data["rooms"]) + 3
    with unreal.ScopedEditorTransaction("Build station blockout"):
        with unreal.ScopedSlowTask(total, "Building station blockout") as task:
            task.make_dialog(True)
            clear_previous()
            mats = build_materials(specs)
            exact = 0
            for s in data["slabs"]:
                if task.should_cancel():
                    warn("cancelled")
                    return
                task.enter_progress_frame(1, "Floors and ceilings")
                exact += 1 if spawn_slab(s, mats, use_gs) else 0
            for d in data["meshes"]:
                if task.should_cancel():
                    warn("cancelled")
                    return
                task.enter_progress_frame(1, "Walls, stairs and props")
                spawn_shape(d, mats)
            for l in data["lights"]:
                task.enter_progress_frame(1, "Lights")
                spawn_light(l)
            for so in data.get("sockets", []):
                spawn_socket(so)
            for ef in data.get("effects", []):
                spawn_effect(ef)
            for r in data["rooms"]:
                task.enter_progress_frame(1, "Labels")
                spawn_room_label(r)
            task.enter_progress_frame(1, "Player start")
            ps = data["playerStart"]
            start = eas.spawn_actor_from_class(unreal.PlayerStart, unreal.Vector(ps["x"] * CM, ps["y"] * CM, ps["z"] * CM + 100),
                                               unreal.Rotator(roll=0.0, pitch=0.0, yaw=float(ps["yaw"])))
            finish(start, "PlayerStart_Atrium", "Gameplay")
            task.enter_progress_frame(1, "Mountains")
            if "terrain" in data:
                build_terrain(data["terrain"], mats)
            task.enter_progress_frame(1, "Environment")
            ensure_environment(data["bounds"])

    log("done: {} slabs ({} exact shapes), {} meshes, {} lights. Save the level (Ctrl+S).".format(
        len(data["slabs"]), exact, len(data["meshes"]), len(data["lights"])))
    log("Next: add a Nav Mesh Bounds Volume over the map, then press Play to walk it.")


main()
