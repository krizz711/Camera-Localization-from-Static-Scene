function distance(p1,p2){
    return Math.hypot(p1.x-p2.x,p1.y-p2.y,p1.z-p2.z);
}

function fovToFocalLength(fov,height){
    const tanHalfFov=Math.tan(degToRad(fov/2));
    return height/2/tanHalfFov;
}

function degToRad(degrees){
    return degrees*Math.PI/180;
}


function randInt(min,max){
    return Math.random()*(max-min)+min;
}


function error1Sphere(point,center,radius){
    return Math.abs(distance(point,center)-radius);
}


function error2Spheres(point,c1,r1,c2,r2){
    return error1Sphere(point,c1,r1)+error1Sphere(point,c2,r2);
}


function error3Spheres(point,c1,r1,c2,r2,c3,r3){
    return error1Sphere(point,c1,r1)+error1Sphere(point,c2,r2)+error1Sphere(point,c3,r3);
}


function averagePoints(points){
    const average ={x:0,y:0};
    points.forEach(({x,y})=>{
        average.x+=x;
        average.y+=y;
    });
    average.x/=points.length;
    average.y/=points.length;
    return average;

}