function drawOutput(distancesToBalls, path, metaData){
    const{width, height}=outputCanvas;
    const ctx = outputCanvas.getContext("2d");

    ctx.fillStyle = "white";
    ctx.fillRect(0,0,width,height);

    const topViewWidth = width*0.8;
    const sideViewWidth = width*0.2;

    ctx.beginPath();
    ctx.moveTo(topViewWidth,0);
    ctx.lineTo(topViewWidth,height);
    ctx.lineWidth=2;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(topViewWidth+sideViewWidth/2,0);
    ctx.lineTo(topViewWidth+sideViewWidth/2,height);
    ctx.lineWidth=1;
    ctx.stroke();


    ctx.fillStyle="black";

    ctx.textBaseline="top";
    ctx.font = "40px Arial";
    ctx.fillText("top view",5,5);

    ctx.save();
    ctx.translate(width,0);
    ctx.rotate(Math.PI/2);


    
    ctx.fillText("side view",5,5);

    ctx.restore();

    ctx.save();

    ctx.translate(topViewWidth/2,height/10);

    const scaler =30;
    ctx.scale(scaler,scaler);


    //drawGrid(ctx,BALLS,distancesToBalls);

    for(let i=BALLS.length-1;i>=1;i--){
        const {x,z,radius,color} =BALLS[i];
        drawCircle(ctx,x,z,radius,color,null);


        //ctx.lineWidth = 0.2;
        //drawCircle(ctx,x,z,distancesToBalls[i],null,color);
    }

    
    path.forEach(point=>{
     
     
    const {x,z}=point;
     
    drawCircle(ctx,x,z,0.05,"black",null);
 
     });

     if(metaData){
        const {x,z} = metaData.tipProperties;
        drawCircle(ctx, x, z,0.2,"red");
     }


     ctx.translate( width/2/scaler,0);

     path.forEach(point=>{
     
     
    const {y,z}=point;
     
    drawCircle(ctx,y,z,0.2,"black",null);
 
     });

     if(metaData){
        const {y,z} = metaData.tipProperties;
        drawCircle(ctx, y, z,0.2,"red");
     }
 


    ctx.restore();

      
}



function drawGrid(ctx,centers,radii){
    const c1=centers[1];
    const c2=centers[2];
    const r1=radii[1];
    const r2=radii[2];


    for(let z=-40;z<=40;z++){
        for(let x=-40;x<=40;x++){
            const point = {x,y:c1.y,z};
            const error = error2Spheres(point,c1,r1,c2,r2);
            const intensity=error*10;
            ctx.fillStyle=`rgb(${intensity},${intensity},${intensity})`;
            ctx.lineWidth=0.1;
            ctx.strokeStyle="grey";
            ctx.fillRect(x-0.5,z-0.5,1,1);

            ctx.strokeRect(x-0.5,z-0.5,1,1);
        }
    }
}




function drawCircle(ctx,x,y,radius,fillStyle,strokeStyle){
    ctx.beginPath();
    ctx.arc(x,y,radius,0,Math.PI*2);
    ctx.fillStyle=fillStyle;
    ctx.strokeStyle=strokeStyle;
    fillStyle && ctx.fill();
     
    strokeStyle && ctx.stroke();
}