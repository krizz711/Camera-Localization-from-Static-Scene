// const _renderer=new THREE.WebGLRenderer({canvas: directionsCanvas, antialias: true});

// const _scene = new THREE.Scene();

// const _arrows = [
//     [1,0,0,0xff0000],
//     [0,1,0,0x00ff00],
//     [0,0,1,0x0000ff]
// ].map(([x,y,z ,color])=>
//      new THREE.ArrowHelper(
//   new THREE.Vector3(x, y, z),
//   new THREE.Vector3(0, 0, 0),
//   1,
//   color
// )

// );

// _arrows.forEach(arrow=>_scene.add(arrow));

// const _aspectRatio = directionsCanvas.width/directionsCanvas.height;
// const _camera = new THREE.PerspectiveCamera(CAMERA_FOV,_aspectRatio);

// _camera.position.z=2;

// _renderer.render(_scene,_camera);



 

const _renderer = new THREE.WebGLRenderer({ canvas: directionsCanvas, antialias: true });

const _scene = new THREE.Scene();

const _arrows = [
  [1, 0, 0, 0xff0000],
  [0, 1, 0, 0x00ff00],
  [0, 0, 1, 0x0000ff]
].map(([x, y, z, color]) =>
  new THREE.ArrowHelper(
    new THREE.Vector3(x, y, z),
    new THREE.Vector3(0, 0, 0),
    1,
    color
  )
);

_arrows.forEach(arrow => _scene.add(arrow));



const _targetArrows = [
  [1, 0, 0, 0x880000],
  [0, 1, 0, 0x008800],
  [0, 0, 1, 0x000088]
].map(([x, y, z, color]) =>
  new THREE.ArrowHelper(
    new THREE.Vector3(x, y, z),
    new THREE.Vector3(0, 0, 0),
    1,
    color
  )
);

_targetArrows.forEach(arrow => _scene.add(arrow));



const _aspectRatio = directionsCanvas.width / directionsCanvas.height;
const CAMERA_FOV = 60;
const _camera = new THREE.PerspectiveCamera(CAMERA_FOV, _aspectRatio);

_camera.position.z = 0.4;

_camera.position.y = 0.2;

_camera.position.x =- 0.1;

// const randomVectors = Array.from({length:3},()=>({
//     x: randInt(-1,1),
//     y: randInt(-1,1),
//     z: randInt(-1,1)
// }));


// updateDirectionsViewer(randomVectors);

 


function updateDirectionsViewer(directions,targetDirections){
    for(let i=0;i<_arrows.length;i++){
        _arrows[i].setDirection(directions[i]);
        _targetArrows[i].setDirection(targetDirections[i]);
    }
    _renderer.render(_scene, _camera);
}