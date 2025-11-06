const thresholdR = 100;
const thresholdG = 50;


function segmentImage(imgData,focalLength,threshold = 80){
    const {width, height, data}=imgData;
    const ctx = segmentationCanvas.getContext("2d");
    const outputData = ctx.createImageData(width,height);
    //const rgbCounts = [0,0,0];
    const rs=[],gs=[],bs=[];

    for(let i=0;i<data.length;i+=4){
        const r=data[i];
        const g=data[i+1];
        const b=data[i+2];
        const a=data[i+3];

        const diffG = g-(r+b)/2;
        const diffR = r-(g+b)/2;
        const diffB = b-(g+r)/2;
        
        const newR= diffR>thresholdR ?255:0;
        const newG=diffG>thresholdG ? 255:0;
        const newB=diffB>threshold ? 255:0;
        // rgbCounts[0]+=newR/255;
        // rgbCounts[1]+=newG/255;
        // rgbCounts[2]+=newB/255;

        const pIndex = i/4;
        const x= pIndex % width;
        const y= Math.floor(pIndex/width);
        newR>0 && rs.push({x,y});
        newG>0 && gs.push({x,y});
        newB>0 && bs.push({x,y});

        outputData.data.set([newR,newG,newB,255], i);
    }
    ctx.putImageData(outputData,0,0);

    const centroids = [
        averagePoints(rs),
        averagePoints(gs),
        averagePoints(bs)
    ];

    centroids.forEach(({x,y})=>drawCircle(ctx,x,y,5,"white"));

    const center = {x: width/2, y: height/2};
    const directions = centroids.map(({x,y})=>{
        const vec3D ={
            x:x-center.x,
            y:-(y-center.y),
            z:-focalLength
        };
        return normalize3D(vec3D);
    })
    const rgbCounts = [rs.length,gs.length,bs.length];

    return {rgbCounts, directions};

}



function distortImage(imgData, focalLength){
    const {width, height, data}=imgData;
    const ctx = distortionCanvas.getContext("2d");
    const circumference = 2*Math.PI*focalLength;
    const outputData = ctx.createImageData(width, height);
    const center ={x: width/2 ,y:height/2};

    for(let y=0;y<height;y++){
        for(let x=0;x<width;x++){
            const dx=x-center.x;
            const dy=y-center.y;
            const d= Math.hypot(dx,dy);
            //const theta = 2*Math.PI*d/circumference;
            const theta = 2*Math.asin(d/2/focalLength);
            const dPrime= Math.tan(theta)*focalLength;
            const phi = Math.atan2(dy,dx);
            const srcX = center.x +dPrime*Math.cos(phi);
            const srcY= center.y +dPrime*Math.sin(phi);
            if (srcX >= 0 && srcX < width && srcY >= 0 && srcY < height) {
                const srcIndex = (Math.round(srcY) * width + Math.round(srcX)) * 4;
                const targetIndex = (y * width + x) * 4;
                for (let i = 0; i <= 3; i++) {
                outputData.data[targetIndex + i] = data[srcIndex + i];
                }
            }

        }
    }
    ctx.putImageData(outputData,0,0);
    return outputData;
}