import bpy, math, os
from mathutils import Vector
from math import radians
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene
S.render.engine='CYCLES'
S.cycles.samples=64; S.cycles.use_denoising=False; S.cycles.max_bounces=6
S.render.resolution_x=1080; S.render.resolution_y=780; S.render.resolution_percentage=100
S.render.image_settings.file_format='PNG'; S.render.film_transparent=False
S.render.threads_mode='FIXED'; S.render.threads=8
S.world=bpy.data.worlds.new('Atmosphere');S.world.use_nodes=True
S.world.node_tree.nodes['Background'].inputs[0].default_value=(0.06,0.055,0.048,1)
S.world.node_tree.nodes['Background'].inputs[1].default_value=.22
S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast'; S.view_settings.exposure=.3

def material(name,c,metal=0,rough=.42,emission=0):
 m=bpy.data.materials.new(name);m.diffuse_color=(*c,1);m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*c,1);p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=rough
 if emission:p.inputs['Emission Color'].default_value=(*c,1);p.inputs['Emission Strength'].default_value=emission
 return m
black=material('Obsidian anodized aluminum',(0.032,.036,.04),.65,.34)
graphite=material('Graphite basalt',(0.09,.085,.07),.15,.5)
metal=material('Warm brushed aluminium',(.47,.39,.28),.78,.27)
glass=material('Smoked translucent glass',(.14,.16,.17),.45,.22)
ivory=material('Warm porcelain',(.70,.65,.54),.05,.45)
wood=material('Smoked walnut',(.19,.105,.048),.05,.46)
cream=material('Natural cotton',(.47,.40,.28),.02,.82)
gray=material('Graphite textile',(.095,.105,.1),0,.8)
screen=material('Black glass display',(.01,.015,.016),.3,.2)
screenline=material('Warm screen interface',(.43,.53,.49),.06,.36,.7)
amber=material('Champagne light',(.98,.63,.29),.15,.27,3.4)
dim=material('Interior indirect lighting',(.70,.55,.36),0,.35,1.6)
floor=material("Studio floor",(.004,.0044,.005),.03,.65)
def finish(o,m,bev=.04):
 o.data.materials.append(m)
 if bev:
  mod=o.modifiers.new('Precision radius','BEVEL');mod.width=bev;mod.segments=3
  mod=o.modifiers.new('Surface normals','WEIGHTED_NORMAL')
 return o
def box(name,loc,d,m,bev=.04,angle=0):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.name=name;o.dimensions=d;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.rotation_euler[2]=radians(angle);return finish(o,m,bev)
def cyl(name,loc,r,depth,m,axis=None):
 bpy.ops.mesh.primitive_cylinder_add(vertices=48,radius=r,depth=depth,location=loc);o=bpy.context.object;o.name=name
 if axis: o.rotation_euler=axis
 return finish(o,m,.018)
def path(name,pts,m,r=.025):
 c=bpy.data.curves.new(name,'CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=4
 s=c.splines.new('POLY');s.points.add(len(pts)-1)
 for p,co in zip(s.points,pts):p.co=(*co,1)
 o=bpy.data.objects.new(name,c);bpy.context.collection.objects.link(o);o.data.materials.append(m);return o
def area(name,loc,target,power,color,size,shape='DISK',size_y=None):
 d=bpy.data.lights.new(name,'AREA');d.energy=power;d.color=color;d.shape=shape;d.size=size
 if size_y:d.size_y=size_y
 o=bpy.data.objects.new(name,d);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler();return o

# A precision-built enterprise sculpture. Six connected machined modules form
# the open PlotArmour chevron, rather than literal miniature buildings.

def local(origin,angle,x,y,z):
 a=radians(angle);return (origin[0]+x*math.cos(a)-y*math.sin(a),origin[1]+x*math.sin(a)+y*math.cos(a),z)
def block(origin,ang,name,x,y,z,d,m,bev=.03):
 return box(name,local(origin,ang,x,y,z),d,m,bev,ang)
def line(origin,ang,name,pts,m,r=.013):
 return path(name,[local(origin,ang,*co) for co in pts],m,r)
dark=material('Deep satin black',(0.021,.024,.027),.55,.28)
silver=material('Satin platinum',(.58,.56,.51),.92,.21)
champagne=material('Soft champagne gold',(.54,.37,.19),.83,.28)
warmwhite=material('Frosted warm glass',(.76,.68,.53),.25,.32)
fabric=material('Woven dark textile',(.055,.047,.036),.05,.85)
matte=material('Ceramic black',(.04,.042,.045),.16,.37)
# The path rises to a single apex and returns down: a recognisable brand form.
# Not a tray or campus, each part is an engineered component in one assembly.
P=[(-5.65,-2.78),(-3.76,-.92),(-1.88,.94),(1.88,.94),(3.76,-.92),(5.65,-2.78)]
angles=[45,45,45,-45,-45,-45]
# Two chamfered rails under the six parts, continuous visible gold hardware.
for a,x,y in [(45,-2.86,-.05),(-45,2.86,-.05)]:
 block((x,y),a,'One continuous metal spine',0,0,.44,(8.0,1.02,.25),champagne,.10)
 block((x,y),a,'Inner black spine',0,0,.35,(8.0,.86,.21),black,.08)
# central apex carved metal vertex. Triangular prism is made in precise local planes.
path('Polished apex connection',[(-1.24,1.55,.52),(0,2.77,.52),(1.24,1.55,.52)],champagne,.12)
path('Continuous energy line',[(-6.55,-3.66,.57),(-5.65,-2.78,.57),(-3.76,-.92,.57),(-1.88,.94,.57),(0,2.80,.57),(1.88,.94,.57),(3.76,-.92,.57),(5.65,-2.78,.57),(6.55,-3.66,.57)],amber,.025)
for i,(o,a) in enumerate(zip(P,angles)):
 # raised square interlinked chassis, milled from a single black aluminum shape.
 block(o,a,'Machined module / '+str(i+1),0,0,.88,(2.52,2.03,.77),dark,.14)
 block(o,a,'Fine platinum seam',0,0,.56,(2.53,2.035,.055),champagne,.035)
 block(o,a,'Recessed top surface',0,0,1.28,(2.30,1.78,.085),matte,.085)
 # fine channel along edge; restrained warm metallic glint, doesn't look like neon.
 line(o,a,'Edge-inlaid signal',[( -1.04,-.78,1.33),(.92,-.78,1.33),(1.03,-.67,1.33)],champagne,.024)
 # flat machined metal insert, offset across each component.
 for n in range(3):
  block(o,a,'Vent detail',-.76+n*.095,.66,1.325,(.04,.27,.019),silver,.008)
 if i==0:
  # Strategy: etched planning datum, brass ruler and polished compass circles.
  block(o,a,'Engineering datum',0,0,1.34,(1.50,1.03,.025),graphite,.04)
  for n in range(4):
   line(o,a,'Survey grid',[(-.56,-.40+n*.19,1.367),(.62,-.40+n*.19,1.367)],silver,.009)
  for n in range(4):
   line(o,a,'Survey grid cross',[(-.53+n*.32,-.42,1.368),(-.53+n*.32,.35,1.368)],silver,.009)
  for r in [.24,.36]:
   pts=[(0.12+r*math.cos(t*math.tau/72),-.03+r*math.sin(t*math.tau/72),1.38) for t in range(73)]
   line(o,a,'Machined axis',pts,champagne,.025)
  line(o,a,'Working diagonal',[(-.6,-.39,1.39),(.66,.35,1.39)],champagne,.024)
 elif i==1:
  # Design and engineering: nested precision-metal frames and a central glass inset.
  for j in range(3):
   f=.85-j*.19;z=1.36+j*.09
   line(o,a,'Nested CAD tooling', [(-f,-f*.62,z),(f,-f*.62,z),(f,f*.62,z),(-f,f*.62,z),(-f,-f*.62,z)],silver if j!=1 else champagne,.041)
  block(o,a,'Precision core',0,0,1.46,(.39,.36,.17),glass,.055)
 elif i==2:
  # Operations: machined modular ledger, ordered storage and spindle.
  for k in range(3):
   for j in range(3):
    h=.07+(k+j)*.025
    block(o,a,'Material ledger',-.57+k*.57,-.40+j*.40,1.36+h/2,(.43,.29,h),silver if (k+j)%3==0 else graphite,.035)
  line(o,a,'Control track',[(-.82,-.58,1.40),(.82,-.58,1.4)],champagne,.025)
 elif i==3:
  # Commercial intelligence: elegant signal architecture.
  for r in [.24,.43,.65]:
   pts=[(r*math.cos(t*math.tau/72),r*math.sin(t*math.tau/72)*.74,1.38) for t in range(73)]
   line(o,a,'Communications wave',pts,champagne if r==.43 else silver,.026)
  cyl('Communication node',local(o,a,0,0,1.47),.14,.23,champagne)
  for t in [0,math.pi/2,math.pi,3*math.pi/2]:
   cyl('Network contact',local(o,a,.67*math.cos(t),.49*math.sin(t),1.39),.055,.08,amber)
 elif i==4:
  # Physical goods: material swatches, tactile folded layers of premium cloth.
  for k,m in enumerate([fabric,cream,ivory]):
   block(o,a,'Folded apparel textile',.03,-.04,1.36+.105*k,(1.53-k*.18,1.0-k*.13,.12),m,.10)
  for n in range(5):
   line(o,a,'Woven seam',[(-.44+n*.18,-.38,1.59),(-.44+n*.18,.38,1.59)],graphite,.007)
 elif i==5:
  # Commerce: a minimal polished product window and packaging module.
  block(o,a,'Commerce packaging',-.23,-.09,1.52,(1.13,.89,.37),graphite,.11)
  block(o,a,'Packaging lid',-.23,-.09,1.72,(1.14,.90,.07),champagne,.06)
  block(o,a,'Second product',.55,.29,1.43,(.45,.50,.21),ivory,.047)
  line(o,a,'Pack registration',[(-.69,-.09,1.76),(.27,-.09,1.76)],silver,.019)
 # Tiny machined locator point, one per physical venture.
 cyl('Machined locator',local(o,a,1.02,-.62,1.36),.04,.07,amber)
# Open apex, architectural raised mark. Two slender polished spans, not a separate logo overlay.
path('Sculptural brand crest',[(-1.18,1.63,1.42),(0,2.84,1.42),(1.18,1.63,1.42)],silver,.11)
path('Brand underline datum',[(-.43,1.18,.93),(.43,1.18,.93)],champagne,.055)
box('Infinite studio floor',(0,0,-.18),(200,200,.15),floor,0)
# Broad studio lighting: a real product photography set.
area('Large key',(-4,-4,11),(0,0,1),1800,(1,.89,.75),6.4,'RECTANGLE',4.5)
area('Long metallic strip',(2,6,8),(0,0,.8),2100,(1,.81,.56),8.0,'RECTANGLE',1.8)
area('Neutral fill',(8,-7,6),(1,-.5,.8),1100,(.76,.86,1),5.0)
area('Soft warm edge',(-10,2,5),(-2,0,.8),900,(1,.93,.79),5.2)
bpy.ops.object.camera_add(location=(6,-15,12)); cam=bpy.context.object;S.camera=cam;cam.data.type='ORTHO'
def camera(loc,target,scale):
 cam.location=loc;cam.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler();cam.data.ortho_scale=scale
mode=os.getenv('RENDER_MODE','preview')
out=os.environ.get("ENTERPRISE_OUTPUT_DIR", "/tmp/plotarmour-enterprise");os.makedirs(out,exist_ok=True)
if mode=='preview':
 S.render.resolution_percentage=65;S.cycles.samples=32
 camera((2.2,-16.5,14.5),(0,-.45,.65),16.4)
 S.render.filepath=out+'/preview2.png';bpy.ops.render.render(write_still=True)
else:
 # Export geometry only; independent lighting in the optional lazy WebGL view.
 bpy.ops.object.select_all(action='DESELECT')
 for o in bpy.context.scene.objects:
  if o.type in {'MESH','CURVE'} and o.name!='Infinite studio floor':o.select_set(True)
 bpy.ops.export_scene.gltf(filepath=out+'/enterprise.glb',export_format='GLB',use_selection=True,export_apply=True,export_lights=False,export_cameras=False)
 S.render.resolution_x=1000;S.render.resolution_y=722;S.render.resolution_percentage=100;S.cycles.samples=72
 camera((2.2,-16.5,14.5),(0,-.45,.65),16.4)
 S.render.filepath=out+'/frame-0.png';bpy.ops.render.render(write_still=True)
 S.cycles.samples=40
 for i,(x,y) in enumerate(P):
  camera((x+2.9,y-5.6,5.3),(x,y,.92),5.3)
  S.render.filepath=f'{out}/frame-{i+1}.png';bpy.ops.render.render(write_still=True)
