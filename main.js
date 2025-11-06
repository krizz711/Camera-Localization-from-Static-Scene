 
// const tipPositions=[];

let tipPositions=[];
 
 
 
 
function loop(){
                const {imgData,metaData}=getInputImageData();
                const CAMERA_FOV=60;

                const focalLength =fovToFocalLength(CAMERA_FOV,imgData.height);

                const distortedImgData =distortImage(imgData,focalLength);
                const {rgbCounts,directions}=segmentImage(distortedImgData,focalLength);

                const distancesToBalls=estimateDistancesToBalls(rgbCounts,focalLength);
                const cameraPosition=estimateCameraPosition(distancesToBalls);

                const targetDirections = BALLS.map(ball=>
                    normalize3D(subtract3D(ball,cameraPosition))
                );


                function rotationScore(rotation){
                    let totalScore=0;
                    for(let i=0;i<directions.length;i++){
                        const rotatedDir= rotate3D(directions[i],rotation);
                        totalScore+= dot3D(rotatedDir,targetDirections[i]);
                    }
                    return totalScore;

                }

                let rotation = {pitch:0,yaw:0,roll:0};
                let maxScore = -Infinity;
                const iterations=10000;
                const maxStep = 0.1;
                for(let i=0;i<=iterations;i++){
                    const candidate = {
                        pitch: rotation.pitch + randInt(-maxStep, maxStep),
                        yaw: rotation.yaw + randInt(-maxStep, maxStep),
                        roll: rotation.roll + randInt(-maxStep, maxStep)
                };
                const score = rotationScore(candidate);
                if(score>maxScore){
                    maxScore=score;
                    rotation=candidate;
                }
            }

            for(let i=0;i<directions.length;i++){
                directions[i]=rotate3D(directions[i],rotation);
            }



                // to-do
                //cameraPosition.y=metaData.cameraPosition.y;
                const {pitch,yaw,roll} = rotation//metaData.tipProperties;

                //end_to_do


                // const tipPosition = {
                //     x: cameraPosition.x+PEN_HEIGHT*Math.sin(roll),
                //     y: cameraPosition.y-PEN_HEIGHT*Math.cos(pitch)*Math.cos(roll),
                //     z: cameraPosition.z-PEN_HEIGHT*Math.sin(pitch)
                // };

                const penVertical = {x:0,y:-PEN_HEIGHT,z:0};

                const penRotation = rotate3D(penVertical,{pitch,yaw,roll});

                const tipPosition = add3D(cameraPosition,penRotation);
                 
                 
 
                
                //console.log(tipPosition.y);

                tipPositions.push(tipPosition);
                updateDirectionsViewer(directions , targetDirections);

                const backupTipPostions = tipPositions;
                tipPositions=backupTipPostions.filter(p=>p.y<0.4);

                //tipPositions.push(cameraPosition);

                drawOutput(distancesToBalls,tipPositions,metaData);
                

                

                requestAnimationFrame(loop);

            }


 






 


 