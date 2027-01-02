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

# Four architectural floors, six distinct business capabilities. Open-sided scale
# model with a continuous champagne light guide and physically modelled furnishings.
import random
random.seed(14)
from mathutils import Quaternion
S.view_settings.exposure=.0
platinum=material('Satin champagne alloy',(.46,.39,.30),.67,.34)
stone=material('Warm limestone',(.43,.36,.27),.08,.60)
plaster=material('Putty plaster',(.41,.365,.30),.02,.76)
bronze=material('Patinated brass',(.47,.32,.17),.85,.31)
darkmetal=material('Blackened bronze',(.045,.039,.032),.62,.34)
paper=material('Ivory paper',(.72,.64,.50),0,.72)
olive=material('Dried olive foliage',(.29,.27,.12),0,.65)
leaflight=material('Olive leaf light',(.49,.43,.22),0,.7)
kraft=material('Kraft packaging',(.42,.28,.15),0,.74)
tape=material('Packing paper tape',(.62,.46,.27),0,.78)
skin=material('Porcelain figure',(.70,.61,.48),.02,.53)
suit=material('Tailored charcoal cloth',(.078,.073,.064),0,.81)
shirtwhite=material('Natural linen',(.73,.64,.5),0,.85)
taupe=material('Taupe cotton',(.36,.30,.23),0,.83)
display=material('Display phosphor',(.79,.62,.38),.03,.42,.8)
glass=material('Smoked architectural glass',(.17,.15,.12),.20,.19)
g=glass.node_tree.nodes.get('Principled BSDF');g.inputs['Transmission Weight'].default_value=.65;g.inputs['IOR'].default_value=1.43

def microtexture(mat,scale,strength,distance):
 nt=mat.node_tree;principled=nt.nodes.get('Principled BSDF')
 noise=nt.nodes.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=scale;noise.inputs['Detail'].default_value=2.5;noise.inputs['Roughness'].default_value=.65
 bump=nt.nodes.new('ShaderNodeBump');bump.inputs['Strength'].default_value=strength;bump.inputs['Distance'].default_value=distance
 nt.links.new(noise.outputs['Fac'],bump.inputs['Height']);nt.links.new(bump.outputs['Normal'],principled.inputs['Normal'])
microtexture(stone,125,.19,.022)
microtexture(plaster,105,.16,.017)
microtexture(kraft,160,.14,.015)
for m in [cream,shirtwhite,taupe,suit,gray]:microtexture(m,210,.16,.011)

def ell(name,loc,scale,m,rot=None,segments=12):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=segments,ring_count=8,location=loc)
 o=bpy.context.object;o.name=name;o.scale=scale
 if rot:o.rotation_euler=rot
 o.data.materials.append(m)
 for p in o.data.polygons:p.use_smooth=True
 return o

def rod(name,a,b,r,m,verts=12):
 a=Vector(a);b=Vector(b);v=b-a
 bpy.ops.mesh.primitive_cylinder_add(vertices=verts,radius=r,depth=v.length,location=(a+b)/2)
 o=bpy.context.object;o.name=name;o.rotation_euler=v.to_track_quat('Z','Y').to_euler();o.data.materials.append(m)
 for p in o.data.polygons:p.use_smooth=True
 return o

def roundpath(name,pts,m,r=.017):
 c=bpy.data.curves.new(name,'CURVE');c.dimensions='3D';c.resolution_u=12;c.bevel_depth=r;c.bevel_resolution=3
 sp=c.splines.new('BEZIER');sp.bezier_points.add(len(pts)-1)
 for p,co in zip(sp.bezier_points,pts):
  p.co=co;p.handle_left_type=p.handle_right_type='AUTO'
 o=bpy.data.objects.new(name,c);bpy.context.collection.objects.link(o);o.data.materials.append(m)
 return o

def crate(x,y,z,w=.65,d=.60,h=.48):
 box('Corrugated carton',(x,y,z+h/2),(w,d,h),kraft,.018)
 box('Packing tape top',(x,y,z+h+.006),(.10,d,.012),tape,.004)
 box('Packing tape front',(x,y-d/2-.005,z+h*.64),(.10,.012,h*.70),tape,.003)
 box('Shipping label',(x+w*.20,y-d/2-.009,z+h*.76),(.20,.009,.12),paper,.003)
def shelf(x,y,z,w=1.6,d=.56,h=1.65,goods='carton'):
 for dx in [-w/2,w/2]:
  for dy in [-d/2,d/2]:box('Warehouse steel upright',(x+dx,y+dy,z+h/2),(.045,.045,h),darkmetal,.008)
 for i in range(4):
  sz=z+.12+i*(h-.1)/3;box('Warehouse shelf',(x,y,sz),(w+.08,d+.08,.055),plaster,.012)
  if i<3:
   for j in range(3):
    xx=x-w*.34+j*w*.34
    if goods=='carton':crate(xx,y,sz+.03,w*.27,d*.81,.30)
    elif goods=='roll':
     rod('Fabric roll',(xx,y-d*.44,sz+.15),(xx,y+d*.44,sz+.15),.13,cream)
     rod('Roll core',(xx,y-d*.46,sz+.15),(xx,y-d*.44,sz+.15),.049,darkmetal)
    else:box('Folded material',(xx,y,sz+.12),(w*.27,d*.82,.16),cream,.05)
def table(x,y,z,w,d,h=.82,top=stone,legs=darkmetal):
 box('Tabletop',(x,y,z+h),(w,d,.07),top,.025)
 for dx in [-w*.43,w*.43]:
  for dy in [-d*.41,d*.41]:box('Table legs',(x+dx,y+dy,z+h*.50),(.065,.065,h),legs,.012)
def cabinet(x,y,z,w,d,h=.79):
 box('Oak cabinet',(x,y,z+h/2),(w,d,h),plaster,.025)
 front=y-d/2-.01
 for i in range(3):
  zz=z+h*(i+.52)/3
  box('Cabinet drawer',(x,front,zz),(w-.045,.028,h/3-.028),stone,.009)
  box('Drawer pull',(x,front-.022,zz+.03),(.17,.025,.025),bronze,.008)
def monitor(x,y,z,w=.65,h=.43,accent='chart'):
 box('Display aluminium stand',(x,y,z+.09),(.23,.23,.045),platinum,.012)
 box('Display riser',(x,y,z+.19),(.065,.055,.22),darkmetal,.009)
 box('Display frame',(x,y,z+.29+h/2),(w,.07,h),darkmetal,.02)
 box('Display surface',(x,y-.041,z+.29+h/2),(w-.04,.013,h-.04),screen,.009)
 front=y-.051
 if accent=='chart':
  for n in range(4):
   zz=z+.34+n*h*.16;box('UI divider',(x,front,zz),(w*.78,.008,.010),glass,.002)
   box('UI bar',(x-w*.23+n*w*.11,front,zz+.028),(w*(.36-n*.047),.008,.016),display,.003)
 elif accent=='cad':
  a=w*.28;b=h*.28;xx=x;zz=z+.29+h/2
  path('CAD isometric drawing',[(xx-a,front,zz-b*.65),(xx+a*.2,front,zz-b),(xx+a,front,zz-b*.2),(xx+a,front,zz+b*.75),(xx-a*.15,front,zz+b),(xx-a,front,zz+b*.15),(xx-a,front,zz-b*.65),(xx-a,front,zz+b*.15),(xx+a*.2,front,zz-b*.15),(xx+a,front,zz+b*.75),(xx+a*.2,front,zz-b*.15),(xx+a*.2,front,zz-b)],screenline,.006)
 else:
  for n in range(3):
   zz=z+.37+n*h*.19;box('Checkbox outline',(x-w*.34,front,zz),(.035,.008,.035),display,.004);box('Task rule',(x+.04,front,zz),(w*.53,.008,.013),screenline,.002)
def chair(x,y,z,angle=0):
 # low-profile task chair, contoured seat and back, swivel base
 a=radians(angle)
 def tr(dx,dy,dz):return (x+dx*math.cos(a)-dy*math.sin(a),y+dx*math.sin(a)+dy*math.cos(a),z+dz)
 box('Chair seat',tr(0,0,.43),(.43,.40,.10),suit,.065,angle)
 box('Chair back',tr(0,.19,.71),(.43,.10,.48),suit,.065,angle)
 rod('Chair post',tr(0,0,.08),tr(0,0,.43),.038,darkmetal)
 for n in range(5):
  aa=n*math.tau/5;rod('Chair base',tr(0,0,.065),tr(.24*math.cos(aa),.24*math.sin(aa),.04),.018,platinum)
def figure(x,y,z,angle=0,seated=False,shirt=shirtwhite,pants=suit,pose='neutral'):
 a=radians(angle)
 def tr(dx,dy,dz):return (x+dx*math.cos(a)-dy*math.sin(a),y+dx*math.sin(a)+dy*math.cos(a),z+dz)
 def body(name,dx,dy,dz,sz,m):return ell(name,tr(dx,dy,dz),sz,m,(0,0,a),segments=16)
 def limb(name,A,B,r1,r2,m):
  A=Vector(tr(*A));B=Vector(tr(*B));v=B-A;Q=v.to_track_quat('Z','Y')
  rings=[(-v.length/2,r1),(-v.length*.40,r1),(v.length*.38,r2),(v.length/2,r2)]
  verts=[tuple(Q@Vector((r*math.cos(t*math.tau/12),r*math.sin(t*math.tau/12),zz))) for zz,r in rings for t in range(12)]
  faces=[tuple(range(11,-1,-1)),tuple(range(36,48))]+[(j*12+i,j*12+(i+1)%12,(j+1)*12+(i+1)%12,(j+1)*12+i) for j in range(3) for i in range(12)]
  o=meshobj(name,verts,faces,(A+B)/2,m)
  for p in o.data.polygons:p.use_smooth=True
  return o
 def torso(hip,shoulder):
  rings=[(hip-.01,.16,.10),(hip+.10,.18,.105),(hip+.22,.16,.112),(hip+.36,.195,.125),(shoulder,.225,.12),(shoulder+.035,.12,.098)]
  n=16;v=[]
  for zz,rx,ry in rings:
   for i in range(n):
    t=math.tau*i/n;v.append(tr(rx*math.cos(t),ry*math.sin(t),zz))
  f=[tuple(range(n-1,-1,-1)),tuple(range((len(rings)-1)*n,len(rings)*n))]+[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(rings)-1) for i in range(n)]
  o=meshobj('Tailored torso',v,f,(0,0,0),shirt)
  for p in o.data.polygons:p.use_smooth=True
  # trace shirt seam and collar for readable silhouette
  path('Shirt neckline',[tr(-.07,-.10,shoulder+.025),tr(0,-.135,shoulder-.06),tr(.07,-.10,shoulder+.025)],shirt,.009)
 if seated:
  hip=.49;shoulder=.95;head=1.20
  for sign in [-1,1]:
   limb('Bent thigh',(sign*.105,.015,.51),(sign*.13,-.27,.48),.085,.069,pants)
   limb('Lower trouser leg',(sign*.13,-.27,.48),(sign*.13,-.32,.11),.067,.047,pants)
   body('Shoe',sign*.13,-.37,.067,(.077,.14,.05),darkmetal)
 else:
  hip=.68;shoulder=1.18;head=1.44
  for sign in [-1,1]:
   stride=(.04 if sign>0 else -.045)
   limb('Tapered thigh',(sign*.10,0,.71),(sign*.105,stride,.40),.083,.061,pants)
   limb('Tapered calf',(sign*.105,stride,.40),(sign*.11,stride-.02,.10),.061,.043,pants)
   body('Shoe',sign*.11,stride-.065,.062,(.075,.13,.052),darkmetal)
 body('Hip',0,0,hip,(.178,.111,.13),pants);torso(hip,shoulder)
 body('Neck',0,0,head-.145,(.052,.058,.086),skin)
 body('Head',0,-.015,head,(.099,.091,.127),skin)
 body('Jaw',0,-.025,head-.065,(.079,.079,.078),skin)
 body('Nose',0,-.103,head-.01,(.020,.028,.031),skin)
 for sign in [-1,1]:body('Ear',sign*.093,-.006,head-.015,(.018,.028,.036),skin)
 body('Hair',0,.017,head+.053,(.101,.094,.080),taupe if shirt==shirtwhite else suit)
 for sign in [-1,1]:
  shoulders=(sign*.205,0,shoulder-.01)
  if seated or pose=='working':
   elbow=(sign*.252,-.07,shoulder-.22);wrist=(sign*.14,-.31,shoulder-.255)
  else:
   elbow=(sign*.232,-.035,shoulder-.24);wrist=(sign*.18,-.08,shoulder-.45)
  limb('Sleeve',shoulders,elbow,.080,.053,shirt)
  limb('Forearm',elbow,wrist,.050,.032,skin if pose=='working' else shirt)
  body('Hand',*wrist,(.036,.042,.054),skin)
def plant(x,y,z,scale=1):
 cyl('Limestone planter',(x,y,z+.24*scale),.19*scale,.48*scale,plaster)
 cyl('Soil cap',(x,y,z+.48*scale),.16*scale,.015,darkmetal)
 trunk=(x,y,z+.48*scale); crown=z+1.20*scale
 rod('Olive trunk',trunk,(x,y,crown),.025*scale,wood)
 for i in range(15):
  ang=i*math.tau/15+random.uniform(-.2,.2)
  rr=random.uniform(.20,.52)*scale;tx=x+rr*math.cos(ang);ty=y+rr*math.sin(ang);tz=crown+random.uniform(-.15,.24)*scale
  rod('Olive branch',(x,y,crown-.24*scale),(tx,ty,tz),.009*scale,wood)
  for j in range(7):
   q=j/7;lx=x+(tx-x)*q+random.uniform(-.075,.075)*scale;ly=y+(ty-y)*q+random.uniform(-.075,.075)*scale;lz=crown-.18*scale+(tz-crown+.18*scale)*q+random.uniform(-.04,.09)*scale
   ell('Olive leaf',(lx,ly,lz),(.065*scale,.020*scale,.009*scale),olive if j%2 else leaflight,(radians(25),radians(15),ang),8)
def folded(x,y,z,w=.65,d=.48,m=cream):
 for j in range(3):box('Folded heavyweight apparel',(x,y,z+.045+j*.075),(w-j*.018,d-j*.018,.08),m,.038)
def tshirt(x,y,z,m,angle=0):
 a=radians(angle)
 def tr(xx,yy,zz):return (x+xx*math.cos(a)-yy*math.sin(a),y+xx*math.sin(a)+yy*math.cos(a),z+zz)
 # Torso is a real soft shell with chest curvature and folds. Open hem and neckline.
 n=28;rows=10;v=[]
 for j in range(rows):
  t=j/(rows-1);zz=-.44+.87*t;w=.242+.018*math.sin(t*math.pi)-.025*(t**5);d=.062+.012*math.sin(t*math.pi)
  for i in range(n):
   p=i*math.tau/n;xx=w*math.cos(p);yy=d*math.sin(p)+.011*math.sin(p*5+0.6*t)*math.sin(math.pi*t)
   # shoulder edge follows natural tee shoulder dip
   zz2=zz-.065*t**7*abs(math.cos(p))+.012*math.sin(3*p+t)*math.sin(math.pi*t)
   v.append(tr(xx,yy,zz2))
 f=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(rows-1) for i in range(n)]
 o=meshobj('Draped jersey body',v,f,(0,0,0),m)
 for po in o.data.polygons:po.use_smooth=True
 so=o.modifiers.new('Fabric thickness','SOLIDIFY');so.thickness=.007
 # shoulder and sleeves share material, three rings taper toward the cuff
 for sign in (-1,1):
  n2=20;vv=[]
  for j,(xx,zz,ry,rz) in enumerate([(sign*.19,.31,.067,.095),(sign*.29,.255,.075,.092),(sign*.405,.15,.062,.080),(sign*.42,.14,.060,.078)]):
   for i in range(n2):
    p=i*math.tau/n2;vv.append(tr(xx+.038*math.sin(p)*sign,ry*math.cos(p),zz+rz*math.sin(p)))
  ff=[(j*n2+i,j*n2+(i+1)%n2,(j+1)*n2+(i+1)%n2,(j+1)*n2+i) for j in range(3) for i in range(n2)]
  sleeve=meshobj('Draped short sleeve',vv,ff,(0,0,0),m)
  for po in sleeve.data.polygons:po.use_smooth=True
  so=sleeve.modifiers.new('Sleeve thickness','SOLIDIFY');so.thickness=.006
  path('Sleeve hem',[tr(sign*.419+.037*math.sin(i*math.tau/40)*sign,.061*math.cos(i*math.tau/40),.14+.078*math.sin(i*math.tau/40)) for i in range(41)],m,.009)
 # collar inserts a visible rib band with a shaped front neck.
 path('Ribbed collar',[tr(.095*math.cos(t*math.tau/48),.062*math.sin(t*math.tau/48),.43-.055*max(0,-math.sin(t*math.tau/48))) for t in range(49)],m,.017)
 path('Hem seam',[tr(.241*math.cos(t*math.tau/48),.062*math.sin(t*math.tau/48),-.431) for t in range(49)],m,.007)
 path('Brass hanger',[tr(-.23,0,.39),tr(0,0,.55),tr(.23,0,.39)],bronze,.011)
 roundpath('Hanger hook',[tr(0,0,.55),tr(0,0,.65),tr(0,.065,.70),tr(0,.10,.64)],bronze,.010)
def rack(x,y,z,w=4,n=7):
 for dx in [-w/2,w/2]:
  rod('Garment rack upright',(x+dx,y,z),(x+dx,y,z+1.70),.028,bronze)
  rod('Garment rack foot',(x+dx,y-.31,z+.025),(x+dx,y+.31,z+.025),.025,bronze)
 rod('Garment rail',(x-w/2,y,z+1.70),(x+w/2,y,z+1.70),.027,bronze)
 for j in range(n):
  xx=x-w*.41+j*w*.82/(n-1)
  tshirt(xx,y,z+1.02,[shirtwhite,gray,taupe,shirtwhite,suit][j%5],angle=52)
def sign(x,y,z,txt,size=.15,m=paper):
 c=bpy.data.curves.new('Lettering','FONT');c.body=txt;c.align_x='CENTER';c.align_y='CENTER';c.size=size;c.extrude=.0008;c.materials.append(m)
 o=bpy.data.objects.new('Architectural lettering',c);bpy.context.collection.objects.link(o);o.location=(x,y,z);o.rotation_euler=(math.pi/2,0,0);return o
def panel(x,y,z,w,h,label,kind='gantt'):
 box('Recessed control panel',(x,y,z),(w,.13,h),darkmetal,.035)
 box('Antiglare glass panel',(x,y-.072,z),(w-.09,.012,h-.09),screen,.016)
 sign(x,y-.082,z+h*.32,label,.11,display)
 if kind=='gantt':
  for i in range(5):
   zz=z+h*.18-i*h*.13
   box('Gantt row divider',(x,y-.082,zz-.05),(w*.84,.008,.008),glass,.001)
   box('Gantt label',(x-w*.32,y-.085,zz),(.16,.008,.020),screenline,.002)
   for j in range(2):
    xx=x-w*.16+j*w*.20+i*.035;box('Gantt progress',(xx,y-.085,zz),(w*(.10+.09*((i+j)%3)),.008,.043),display if j==1 else platinum,.005)
 else:
  for i in range(4):
   zz=z+h*.16-i*h*.15;box('Status icon',(x-w*.35,y-.086,zz),(.035,.008,.035),display,.004);box('Ticket row',(x+.04,y-.085,zz),(w*.66-.22,.008,.018),platinum,.003)
def taskmarker(x,y,z,txt):
 box('Workflow plaque',(x,y,z+.115),(1.52,.075,.24),darkmetal,.028)
 sign(x,y-.044,z+.115,txt,.105,paper)

# Direct data-block geometry avoids the dependency-graph overhead of repeated operators.
def meshobj(name,vertices,faces,loc,m,bev=0):
 me=bpy.data.meshes.new(name);me.from_pydata(vertices,[],faces);me.update()
 o=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(o);o.location=loc
 return finish(o,m,bev)
def box(name,loc,d,m,bev=.04,angle=0):
 x,y,z=[a/2 for a in d]
 v=[(-x,-y,-z),(x,-y,-z),(x,y,-z),(-x,y,-z),(-x,-y,z),(x,-y,z),(x,y,z),(-x,y,z)]
 f=[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]
 o=meshobj(name,v,f,loc,m,bev);o.rotation_euler[2]=radians(angle);return o
def cylinder_mesh(name,loc,r,depth,m,verts=32):
 v=[(r*math.cos(i*math.tau/verts),r*math.sin(i*math.tau/verts),s*depth*.5) for s in (-1,1) for i in range(verts)]
 f=[tuple(range(verts-1,-1,-1)),tuple(range(verts,verts*2))]+[(i,(i+1)%verts,(i+1)%verts+verts,i+verts) for i in range(verts)]
 o=meshobj(name,v,f,loc,m)
 for poly in o.data.polygons:
  if len(poly.vertices)==4:poly.use_smooth=True
 return o
def cyl(name,loc,r,depth,m,axis=None):
 o=cylinder_mesh(name,loc,r,depth,m,32)
 if axis:o.rotation_euler=axis
 return o
def rod(name,a,b,r,m,verts=12):
 a=Vector(a);b=Vector(b);v=b-a;o=cylinder_mesh(name,(a+b)/2,r,v.length,m,verts)
 o.rotation_euler=v.to_track_quat('Z','Y').to_euler();return o
def ell(name,loc,scale,m,rot=None,segments=12):
 rings=8;v=[(0,0,scale[2])]
 for j in range(1,rings):
  phi=math.pi*j/rings
  for i in range(segments):
   a=i*math.tau/segments;v.append((scale[0]*math.sin(phi)*math.cos(a),scale[1]*math.sin(phi)*math.sin(a),scale[2]*math.cos(phi)))
 v.append((0,0,-scale[2]));bottom=len(v)-1
 f=[]
 for i in range(segments):
  k=1+i;n=1+(i+1)%segments;f.append((0,k,n))
  for j in range(rings-2):
   a=1+j*segments+i;b=1+j*segments+(i+1)%segments;f.append((a,a+segments,b+segments,b))
  f.append((bottom,1+(rings-2)*segments+(i+1)%segments,1+(rings-2)*segments+i))
 o=meshobj(name,v,f,loc,m)
 for p in o.data.polygons:p.use_smooth=True
 if rot:o.rotation_euler=rot
 return o

# Main stepped architecture. Front is -Y. Broad model floors with rounded
# champagne metal fascia and limestone surfaces, visibly connected.
LEVELS=[.31,3.05,5.79,8.53]
for i,z in enumerate(LEVELS):
 box('Floating alloy floor '+str(i+1),(0,0,z-.18),(12.15,6.05,.36),platinum,.175)
 box('Light limestone inset '+str(i+1),(0,0,z+.006),(11.98,5.90,.06),stone,.12)
 # seam under each slab
 box('Dark shadow reveal',(0,0,z-.32),(11.92,5.81,.055),darkmetal,.025)
 if i<3:
  for x in [-5.55,5.43]:
   box('Recessed architectural column',(x,2.43,z+1.20),(.24,.23,2.41),darkmetal,.025)
  box('Rear architectural partition',(0,2.73,z+1.20),(10.78,.26,2.40),plaster,.025)
  # transom dark bronze and underfloor linear lighting
  box('Ceiling lighting housing',(0,1.9,z+2.36),(8.7,.105,.05),bronze,.013)
  box('Recessed warm light',(0,1.87,z+2.332),(8.65,.058,.018),dim,.004)
# 01 Keystone diagnose + sourcing. Left advisory glass conference; right warehouse.
z=LEVELS[0]
box('Conference room left divider',(-5.18,.7,z+1.20),(.22,3.85,2.40),plaster,.025)
# thin black glazing frames, subtle glass offset behind rather than obscuring figures
for x in [-4.85,-2.95,-1.03,1.0]:
 box('Conference glazing mullion',(x,-.64,z+1.20),(.043,.043,2.40),darkmetal,.006)
for zz in [z+.03,z+2.36]:box('Glass header rail',(-1.94,-.64,zz),(5.85,.06,.045),darkmetal,.005)
box('Conference glass side',(1.03,.8,z+1.20),(.024,2.86,2.27),glass,.003)
table(-2.05,.58,z,3.75,1.39,.79,stone)
for x in [-3.3,-2.1,-.9]:
 chair(x,-.40,z,180);figure(x,-.4,z,180,True,shirt=[suit,shirtwhite,taupe][int(abs(x))%3],pose='working')
 chair(x,1.54,z,0);figure(x,1.54,z,0,True,shirt=[shirtwhite,suit,taupe][int(abs(x))%3])
for x in [-3.15,-1.86,-.65]:box('Meeting notebook',(x,.35,z+.84),(.36,.24,.025),darkmetal,.016)
box('Advisory title wall',(-4.7,2.52,z+1.14),(1.25,.10,1.89),graphite,.035)
# logo geometry installed in the wall
path('PlotArmour mark',[(-5.12,2.452,z+1.34),(-4.72,2.452,z+1.77),(-4.32,2.452,z+1.34)],amber,.035)
path('PlotArmour underscore',[(-4.84,2.452,z+1.20),(-4.60,2.452,z+1.20)],amber,.025)
plant(-5.06,-1.86,z,1.04);plant(.87,2.02,z,.72)
shelf(3.04,2.10,z,1.85,.62,1.72);shelf(5.02,2.10,z,1.62,.62,1.72)
crate(4.7,-.95,z,.92,.80,.55);crate(4.65,-.95,z+.55,.68,.74,.46);crate(3.86,-.67,z,.63,.62,.43)
figure(3.23,-1.06,z,85,False,shirtwhite,suit,'working')
box('Pallet deck',(4.43,-.92,z+.04),(2.0,.92,.08),wood,.025)
rod('Trolley upright',(3.79,-1.25,z+.06),(3.79,-1.25,z+.83),.025,bronze)
rod('Trolley grip',(3.79,-1.25,z+.83),(3.79,-1.65,z+.83),.025,bronze)
# 02 Studio design and build; believable workbenches, screens, books and lighting.
z=LEVELS[1]
for j,x in enumerate([-3.75,-.10,3.65]):
 table(x,.56,z,2.7,1.12,.80,stone)
 cabinet(x-.98,.62,z,.68,.82,.76)
 monitor(x+.18,.72,z+.84,.76,.47,'cad')
 box('Keyboard',(x+.17,.19,z+.85),(.42,.18,.026),darkmetal,.018)
 ell('Mouse',(x+.46,.18,z+.86),(.065,.087,.024),darkmetal)
 for k in range(3):box('Sample folder',(x+.86,.71+k*.13,z+.87),(.28,.095,.04),paper if k%2 else graphite,.008)
 chair(x+.15,-.49,z,180);figure(x+.15,-.42,z,180,True,shirt=shirtwhite if j!=1 else taupe,pose='working')
 # upright desk lamp, warm pools under rectangular brass tube
 rod('Lamp post',(x-1.18,.91,z+.84),(x-1.18,.91,z+1.50),.015,bronze)
 rod('Lamp arm',(x-1.18,.91,z+1.5),(x-.55,.91,z+1.5),.013,bronze)
 box('Lamp strip',(x-.77,.91,z+1.48),(.43,.047,.027),dim,.008)
 for k in range(3):box('Design reference books',(x-.93+k*.12,1.0,z+.98),(.105,.28,.25),taupe if k==1 else paper,.009)
panel(-3.76,1.87,z+1.48,2.18,.72,'Design system','tasks')
panel(-.1,1.87,z+1.48,2.18,.72,'Engineering','gantt')
panel(3.65,1.87,z+1.48,2.18,.72,'Delivery plan','tasks')
plant(5.43,-1.65,z,.79)
# 03 Verity + Relay: tangible stock-to-production-to-packing process and order dashboard.
z=LEVELS[2]
# material and sample store, stock/QC workstation, sewing table/packing on left and center.
shelf(-4.8,1.05,z,1.60,.74,1.65,'roll')
table(-2.6,.14,z,1.35,.86,.79);monitor(-2.60,.17,z+.83,.55,.36,'tasks')
figure(-2.50,-.78,z,180,False,shirtwhite,suit,'working')
table(-.28,.05,z,1.64,.94,.80)
box('Sewing motor base',(-.37,.06,z+.87),(.94,.34,.07),plaster,.05)
box('Sewing machine column',(-.08,.08,z+1.10),(.26,.28,.42),stone,.07)
box('Sewing machine arm',(-.41,.08,z+1.30),(.88,.26,.25),stone,.08)
rod('Needle spindle',(-.78,-.03,z+.89),(-.78,-.03,z+1.18),.016,platinum)
box('Cloth workpiece',(-.68,-.22,z+.855),(.58,.46,.045),shirtwhite,.022)
figure(-.53,-.78,z,180,False,shirtwhite,taupe,'working')
table(1.70,.27,z,1.25,.83,.80);crate(1.68,.26,z+.84,.65,.55,.37);crate(2.05,-.84,z,.88,.73,.55)
panel(-1.64,1.94,z+1.52,6.8,.90,'ORDERS / INVENTORY / PRODUCTION / QUALITY','gantt')
# relay: inquiry and follow up station on right.
cabinet(4.02,1.02,z,2.10,.90,.82)
monitor(3.65,1.06,z+.86,.70,.43,'tasks');monitor(4.55,1.06,z+.86,.70,.43,'chart')
panel(4.24,1.92,z+1.49,2.44,1.02,'ENQUIRIES / FOLLOW-UPS','tasks')
figure(4.19,-.02,z,180,False,shirt=taupe,pants=suit,pose='working')
for x,name in [(-4.83,'Material store'),(-2.57,'Stock & approval'),(-.30,'Production'),(1.74,'Packing'),(4.25,'Enquiry & follow-up')]:taskmarker(x,-1.87,z,name)
path('Verity floor process rail',[(-5.44,-2.23,z+.085),(4.8,-2.23,z+.085)],bronze,.033)
for x in [-3.74,-1.50,.72,3.05]:path('Process arrow',[(x-.12,-2.34,z+.088),(x+.05,-2.23,z+.088),(x-.12,-2.12,z+.088)],bronze,.025)
# 04 physical merchandise and launch commerce; clothing showroom, counter, order boxes.
z=LEVELS[3]
rack(-3.17,1.65,z,4.35,8);rack(1.75,1.65,z,4.2,8)
plant(-5.19,.0,z,1.19)
table(-1.15,-.06,z,3.8,1.17,.69)
for x,m in [(-2.47,gray),(-1.61,cream),(-.75,shirtwhite),(.11,suit)]:folded(x,-.10,z+.74,.65,.68,m)
cabinet(3.96,.15,z,1.85,1.05,.87)
box('Merchandising pedestal',(-3.66,-.79,z+.27),(1.01,.86,.54),plaster,.035)
folded(-3.66,-.79,z+.56,.72,.61,gray)
box('Product packaging display',(1.63,-.02,z+.22),(.65,.60,.44),kraft,.026)
folded(1.63,-.02,z+.45,.53,.43,shirtwhite)
monitor(4.35,.23,z+.91,.54,.34,'tasks')
figure(3.18,-.76,z,180,False,shirtwhite,suit,'working')
for x,y in [(5.1,1.75),(4.15,1.69),(5.02,2.5)]:
 crate(x,y,z,.67,.65,.49)
crate(5.1,1.75,z+.49,.60,.56,.41)
# shopping bags in paper and folded garment packing
for x in [2.54,2.94]:
 box('Shopping bag',(x,.28,z+.23),(.30,.23,.43),paper,.025)
 roundpath('Bag handle',[(x-.09,.24,z+.43),(x-.09,.24,z+.56),(x+.09,.24,z+.56),(x+.09,.24,z+.43)],bronze,.013)
# Rectilinear glowing route follows front of the model with intentionally curved elbows.
# Floor guide on each surface, vertical runs hugging the front fascia.
def route(pts):
 path('Continuous enterprise light guide',pts,amber,.032)
# Rounded bends built with sample quarter-circle points, not a jagged zigzag.
def soft_polyline(points,r=.19):
 out=[points[0]]
 for i in range(1,len(points)-1):
  p=Vector(points[i]);a=Vector(points[i-1])-p;b=Vector(points[i+1])-p
  rr=min(r,a.length*.48,b.length*.48);A=p+a.normalized()*rr;B=p+b.normalized()*rr
  for j in range(9):
   t=j/8;v=(1-t)**2*A+2*(1-t)*t*p+t*t*B;out.append(tuple(v))
 out.append(points[-1]);return out
route(soft_polyline([(-4.75,-2.79,LEVELS[0]+.075),(2.45,-2.79,LEVELS[0]+.075),(2.45,-3.10,LEVELS[0]+.075),(2.45,-3.10,LEVELS[1]+.075),(-1.88,-3.10,LEVELS[1]+.075),(-1.88,-3.10,LEVELS[2]+.075),(1.93,-3.10,LEVELS[2]+.075),(1.93,-3.10,LEVELS[3]+.075),(-4.36,-3.10,LEVELS[3]+.075),(-4.36,-2.72,LEVELS[3]+.075)],.20))
for x,y,z in [(-4.75,-2.79,LEVELS[0]+.075),(2.45,-3.1,LEVELS[1]+.075),(-1.88,-3.1,LEVELS[2]+.075),(1.93,-3.1,LEVELS[3]+.075),(-4.36,-2.72,LEVELS[3]+.075)]:
 ell('Illuminated connection node',(x,y,z),(.071,.071,.071),amber,segments=16)
# Environment and architectural photography lighting.
box('Infinite studio floor',(0,0,-.16),(200,200,.15),floor,0)
area('Large softbox',(-5.7,-7.5,15),(0,0,4),1700,(1,.90,.76),8.0,'RECTANGLE',5.5)
area('Champagne rim strip',(4.5,5.7,13),(0,0,4),2200,(1,.79,.52),7,'RECTANGLE',2.0)
area('Soft white fill',(8,-8,9),(0,0,4),1000,(.87,.91,1),6.5)
area('Front subdued bounce',(-8,-12,6),(0,0,3),380,(1,.94,.85),7)
# Under-ceiling bounces clarify fine interior geometry on each level.
for zz in LEVELS[:3]:
 area('Interior front fill',(0,-4.50,zz+1.52),(0,.8,zz+1.0),85,(1,.91,.78),7,'RECTANGLE',1.0)
 area('Interior warm wash',(0,.2,zz+2.36),(0,0,zz),85,(1,.83,.59),5,'RECTANGLE',1.1)
bpy.ops.object.camera_add();cam=bpy.context.object;S.camera=cam;cam.data.type='ORTHO'
def camera(loc,target,scale,dof=False,fstop=2.8):
 cam.location=loc;cam.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler();cam.data.ortho_scale=scale
 cam.data.dof.use_dof=dof;cam.data.dof.focus_distance=(Vector(target)-Vector(loc)).length;cam.data.dof.aperture_fstop=fstop
mode=os.getenv('RENDER_MODE','preview')
out=os.environ.get('ENTERPRISE_OUTPUT_DIR','/tmp/pa-architecture/output');os.makedirs(out,exist_ok=True)
S.render.resolution_x=1080;S.render.resolution_y=900;S.render.resolution_percentage=100
if mode=='preview':
 S.render.resolution_percentage=60;S.cycles.samples=28;S.cycles.use_denoising=False
 camera((6,-26,10.5),(0,0,4.62),15.5)
 S.render.filepath=out+'/preview.png';bpy.ops.render.render(write_still=True)
elif mode in ('release', 'frames'):
 camera((6,-26,10.5),(0,0,4.62),15.5)
 S.cycles.samples=56;S.cycles.use_denoising=False;S.cycles.use_adaptive_sampling=True;S.cycles.adaptive_threshold=.075
 S.render.filepath=out+'/frame-0.png';bpy.ops.render.render(write_still=True)
 S.cycles.samples=32;S.cycles.adaptive_threshold=.08
 S.render.resolution_percentage=82
 # Each venture is a real camera movement into the same connected environment.
 cams=[((2,-19,4.3),(-2.2,.15,1.3),8.6),((4,-20,7.0),(0,.1,4.15),12.4),((3,-18,8.8),(-1.65,.05,6.77),9.8),((10,-18,9.4),(4.10,.30,6.75),5.6),((2,-19,13.5),(-1.45,.35,9.42),10.7),((10,-18,12.7),(3.35,.16,9.41),7.8)]
 for i,(loc,target,scale) in enumerate(cams):
  camera(loc,target,scale,True,4.0)
  S.render.filepath=f'{out}/frame-{i+1}.png';bpy.ops.render.render(write_still=True)
if mode in ('model','release'):
 # Bake modifiers and merge by material, retaining actual geometry but minimizing draw calls.
 bpy.ops.object.select_all(action='DESELECT')
 for o in list(S.objects):
  if o.type in {'MESH','CURVE','FONT'} and o.name!='Infinite studio floor':
   o.select_set(True)
 bpy.context.view_layer.objects.active=next(o for o in S.objects if o.select_get())
 bpy.ops.object.convert(target='MESH')
 groups={}
 for o in list(bpy.context.selected_objects):
  if o.type=='MESH':
   key=tuple(m.name if m else '' for m in o.data.materials)
   groups.setdefault(key,[]).append(o)
 for key,objs in groups.items():
  bpy.ops.object.select_all(action='DESELECT')
  for o in objs:o.select_set(True)
  bpy.context.view_layer.objects.active=objs[0]
  if len(objs)>1:bpy.ops.object.join()
  bpy.context.object.name='Architectural material • '+''.join(key)
 bpy.ops.object.select_all(action='DESELECT')
 for o in S.objects:
  if o.type=='MESH' and o.name!='Infinite studio floor':o.select_set(True)
 bpy.ops.export_scene.gltf(filepath=out+'/enterprise.glb',export_format='GLB',use_selection=True,export_apply=True,export_lights=False,export_cameras=False)
