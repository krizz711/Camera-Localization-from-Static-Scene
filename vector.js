function add(v1,v2){
    return {
        x:v1.x+v2.x,
        y:v1.y+v2.y
    };
}


function subtract(v1,v2){
    return {
        x:v1.x-v2.x,
        y:v1.y-v2.y
    };
}

function scale(v,scalar){
    return {
        x:v.x*scalar,
        y:v.y*scalar
    };
}

function magnitude(v){
    return Math.hypot(v.x,v.y);
}

function normalize(v){
    const mag=magnitude(v);
    return scale(v,1/mag);
}

function perpendicular(v){
    return {
        x:-v.y,
        y:v.x
    }
}


function direction(v){
    return Math.atan2(v.y,v.x);
}

function normalize3D(v){
    const mag=Math.hypot(v.x,v.y,v.z);
    return {
        x:v.x/mag,
        y:v.y/mag,
        z:v.z/mag

    };
}


function subtract3D(v1,v2){
    return {
        x:v1.x-v2.x,
        y:v1.y-v2.y,
        z:v1.z-v2.z
    };
}


// function rotate3D({x,y,z},{pitch,yaw,roll}){
//     const vector = new THREE.Vector3(x,y,z);
//     const rotation =  new THREE.Euler(pitch,yaw,roll);
//     vector.applyEuler(rotation);
//     return vector;
// }


 


function add3D(v1,v2){
    return {
        x:v1.x+v2.x,
        y:v1.y+v2.y,
        z:v1.z+v2.z
    };
}


function dot3D(v1,v2){
    return v1.x*v2.x+v1.y*v2.y+v1.z*v2.z;
}



function rotate(x,y,angle){
    const dir = direction({x,y});
    const newDir = dir + angle;
    const mag = magnitude({x,y});
    return [
        Math.cos(newDir)*mag,
        Math.sin(newDir)*mag
        ];
}


function rotate3D({x,y,z},{pitch,yaw,roll}){
    [x,y]=rotate(x,y,roll);
    [x,z]=rotate(x,z,yaw);
    [y,z]=rotate(y,z,pitch);
    return {x,y,z};
}
