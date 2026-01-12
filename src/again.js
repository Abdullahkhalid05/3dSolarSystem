import * as THREE from 'three'
import { OrbitControls } from 'three-stdlib'
import starsTexture from './img/stars.jpg';
import sunTexture from './img/sun.jpg';
import mercuryTexture from './img/mercury.jpg';
import venusTexture from './img/venus.jpg';
import earthTexture from './img/earth.jpg';
import marsTexture from './img/mars.jpg';
import jupiterTexture from './img/jupiter.jpg';
import saturnTexture from './img/saturn.jpg';
import saturnRingTexture from './img/saturn ring.png';
import uranusTexture from './img/uranus.jpg';
import uranusRingTexture from './img/uranus ring.png';
import neptuneTexture from './img/neptune.jpg';
import plutoTexture from './img/pluto.jpg';

const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
const render = new THREE.WebGLRenderer()
render.setSize(window.innerWidth , window.innerHeight)
document.body.appendChild(render.domElement)

camera.position.set(-90, 140, 140)

scene.add(camera)


const loader = new THREE.CubeTextureLoader()
const textureLoader = new THREE.TextureLoader()

const ambientLight = new THREE.AmbientLight(0x333333 , 2);
ambientLight.position.set(0,0,0)
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0xFFFFFF, 20, 500, 2);
pointLight.position.set(0,0,0)
scene.add(pointLight);


const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(-10, 0, 0);
scene.add(dirLight);


const sunGeo = new THREE.SphereGeometry(6,30,30)
const sunMat = new THREE.MeshBasicMaterial(
    {
        map: textureLoader.load(sunTexture),
        wireframe: true
    }
)
const sun = new THREE.Mesh(sunGeo , sunMat)


const createPlanete = (size, texture , position , ring)=>{
   const mat = new THREE.MeshBasicMaterial({
    map: textureLoader.load(texture),
    wireframe: true
   })
   const geo = new THREE.SphereGeometry(size, 30 , 30)
   const mesh = new THREE.Mesh(geo , mat)
   mesh.position.set(position , 0 , 0)
   const obj = new THREE.Object3D()
   if (ring) {
    const ringGeo = new THREE.RingGeometry(
        ring.innerRadius,
        ring.outerRadius,
        20
    )
    const ringMat = new THREE.MeshBasicMaterial({
        map: textureLoader.load(ring.texture) ,
        side : THREE.DoubleSide
    })
    const ringMesh = new THREE.Mesh(ringGeo , ringMat)
    obj.add(ringMesh)
    ringMesh.rotation.x = -0.5 * Math.PI;
    ringMesh.position.x = position;
   }
   obj.add(mesh)
   scene.add(obj)
   return { mesh , obj}
}





sun.position.set(0,0,0)
scene.add(sun)

const mercury = createPlanete(3.2, mercuryTexture, 28);
const venus = createPlanete(5.8, venusTexture, 44);
const earth = createPlanete(6, earthTexture, 62);
const mars = createPlanete(4, marsTexture, 78);
const jupiter = createPlanete(12, jupiterTexture, 100);
const saturn = createPlanete(10, saturnTexture, 138, {
    innerRadius: 10,
    outerRadius: 20,
    texture: saturnRingTexture
});
const uranus = createPlanete(7, uranusTexture, 176, {
    innerRadius: 7,
    outerRadius: 12,
    texture: uranusRingTexture
});
const neptune = createPlanete(7, neptuneTexture, 200);
const pluto = createPlanete(2.8, plutoTexture, 216);


const orbit = new OrbitControls(camera , render.domElement) 
const starBackground = loader.load([
    starsTexture,
    starsTexture,
    starsTexture,
    starsTexture,
    starsTexture,
    starsTexture
])


orbit.update()
scene.background = starBackground
const again = () => {
    sun.rotateY(0.01)
     mercury.mesh.rotateY(0.004);
    venus.mesh.rotateY(0.002);
    earth.mesh.rotateY(0.02);
    mars.mesh.rotateY(0.018);
    jupiter.mesh.rotateY(0.04);
    saturn.mesh.rotateY(0.038);
    uranus.mesh.rotateY(0.03);
    neptune.mesh.rotateY(0.032);
    pluto.mesh.rotateY(0.008);

    mercury.obj.rotateY(0.04);
    venus.obj.rotateY(0.015);
    earth.obj.rotateY(0.01);
    mars.obj.rotateY(0.008);
    jupiter.obj.rotateY(0.002);
    saturn.obj.rotateY(0.001);
    uranus.obj.rotateY(0.0009);
    neptune.obj.rotateY(0.0006);
    pluto.obj.rotateY(0.0002);
    render.render(scene , camera )

}

render.setAnimationLoop(again)


 