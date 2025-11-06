
let initialApparentRadii = null;

function estimateDistancesToBalls(rgbCounts,focalLength){
const apparentRadii = rgbCounts.map(area => Math.sqrt(area / Math.PI));
if(!initialApparentRadii){
initialApparentRadii=apparentRadii;
}
const distancesToBalls =[];

for(let i=0;i<apparentRadii.length;i++){
                      
                     
//let ratio = initialApparentRadii[i] / apparentRadii[i];
                    
//distancesToBalls[i] = INITIAL_DISTANCES_TO_BALLS[i] * ratio;

const alpha = Math.asin(apparentRadii[i]/focalLength);
distancesToBalls[i]=BALLS[i].radius/Math.sin(alpha);

    }
    return distancesToBalls;

}

let startPoint = {x:3,z:10,y:1};
function estimateCameraPosition(distancesToBalls,iterations =10000){
    const c0=BALLS[0];
    const c1=BALLS[1];
    const c2 = BALLS[2];
    const r0 = distancesToBalls[0];
    const r1 = distancesToBalls[1];
    const r2 = distancesToBalls[2];

     
    let point = startPoint;
    let minError = Infinity;
    const maxstep = 1;
    let improved = true;
    for(let i=1;i<=iterations;i++){
    // while(improved){
    //     improved=false;
    //     const L={x:point.x-step,z:point.z,y:point.y};
    //     const R={x:point.x+step,z:point.z,y:point.y};
    //     const F={x:point.x,z:point.z-step,y:point.y};
    //     const B={x:point.x,z:point.z+step,y:point.y};
    //     const U={x:point.x,z:point.z,y:point.y+step};
    //     const D={x:point.x,z:point.z,y:point.y-step};

    //     const candidates = [L,R,F,B,U,D];
    //     candidates.forEach(candidate=>{
    //         const error=error3Spheres(candidate,c0,r0,c1,r1,c2,r2);
    //         if(error<minError){
    //             minError=error;
    //             point=candidate;
    //             improved=true;
    //         }
    //     });
        const candidate={
            x:point.x+randInt(-maxstep,maxstep),
            z:point.z+randInt(-maxstep,maxstep),
            y:point.y+randInt(-maxstep,maxstep)
        

        };
        const error=error3Spheres(candidate,c0,r0,c1,r1,c2,r2);
        if(error<minError){
            minError=error;
            point=candidate;
            }
        startPoint=point;

        

         

    }
    return point ;
}





function estimateCameraPosition_james(distancesToBalls){
const a= DISTANCE_BETWEEN_BALLS;
const b= distancesToBalls[2];
const c= distancesToBalls[1];
const x=(b**2-a**2-c**2)/(2*a);
const xOffset =a/2;
const z= Math.sqrt(c**2-x**2);
const cameraPosition = {x:x+xOffset,z};
 

return cameraPosition;
}