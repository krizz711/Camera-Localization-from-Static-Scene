const useStaticCamera=false;


const renderer= new THREE.WebGLRenderer({canvas:simulationCanvas, antialias: true});


const scene = new THREE.Scene();

BALLS.forEach(ball =>{
    const geometry = new THREE.SphereGeometry(ball.radius,50,50);
    const material = new THREE.MeshBasicMaterial({color: ball.color});
    const mesh = new THREE.Mesh(geometry,material);
    mesh.position.copy(ball);
    scene.add(mesh);
});

const cameraPen = new THREE.Group();

const stickGeometry = new THREE.BoxGeometry(1,PEN_HEIGHT,1);
const material=new THREE.MeshBasicMaterial();
const stick = new THREE.Mesh(stickGeometry,material);

stick.position.y=PEN_HEIGHT/2;

const boxGeometry = new THREE.BoxGeometry(4,3,1);
const box = new THREE.Mesh(boxGeometry, material);
box.position.y=PEN_HEIGHT;
cameraPen.add(box);

const asspectRatio = simulationCanvas.width/simulationCanvas.height;
const camera= new THREE.PerspectiveCamera(60,asspectRatio);
camera.position.y= PEN_HEIGHT;

cameraPen.add(camera);


cameraPen.add(stick);
scene.add(cameraPen);

 
const staticCamera= new THREE.PerspectiveCamera(60,asspectRatio);

staticCamera.position.copy(INITIAL_CAMERA_POSITION);
staticCamera.position.z=80;


const path=generateCirclePath (INITIAL_TIP_POSITION);

 


function updateSimulation(){
    const tipProperties = path.shift();
    cameraPen.position.copy(tipProperties); 
    const {pitch,yaw,roll}=tipProperties;
    cameraPen.rotation.set(pitch,yaw,roll);

    renderer.render(scene,useStaticCamera ? staticCamera:camera);
    const cameraPosition = new THREE.Vector3();
    camera.getWorldPosition(cameraPosition)
    return {tipProperties,cameraPosition};

}


function getSimulationImageData(){
    const {width,height}=simulationCanvas;
    const pixels = new Uint8ClampedArray(width*height*4);
    const gl =simulationCanvas.getContext("webgl");
    gl.readPixels(0,0,width,height,gl.RGBA,gl.UNSIGNED_BYTE,pixels);

    // fix vertical flip
    for(let y=0;y<height/2;y++){
        for(let x=0;x<width;x++){
            for(let i=0;i<3;i++){
                const topIndex = (y*width+x)*4+i;
                const bottomY=height - y-1;
                const bottomIndex = (bottomY*width+x)*4+i;
                const aux = pixels[topIndex];
                pixels[topIndex]=pixels[bottomIndex];
                pixels[bottomIndex]=aux;
            }
        }

    }

    const imgData = new ImageData(pixels, width, height);
    return imgData; 
}


function generateCirclePath(start,disturbance=0.05   , radius=10,pointCount=400){
    const points=[];
    const center={x:start.x,y:start.y,z:start.z+radius};
    for(let i=0;i<pointCount;i++){
    const angle=(i/pointCount)*Math.PI*2+Math.PI/2;
    const x=center.x-radius*Math.cos(angle);
    const z=center.z-radius*Math.sin(angle);
    const y= center.y;

    const pitch =randInt(-disturbance,disturbance);
    const yaw =randInt(-disturbance,disturbance);
    const roll =randInt(-disturbance,disturbance);

    points.push({x,y,z,pitch,yaw,roll});
    }
    return points;

}