
let inputType=null;
 
videoButton.onclick=function(){
    fileInput.click();
}

 
 

fileInput.onchange = function(event) {
                const file = event.target.files[0];
                inputVideo.src = URL.createObjectURL(file);
                inputVideo.play();
                   
            };


 

inputVideo.onloadeddata = function(){
                inputType="video";
                videoCanvas.width = inputVideo.videoWidth;
                videoCanvas.height = inputVideo.videoHeight;

                finalizeInterface(videoCanvas.width,videoCanvas.height);
                 
                simulationCanvas.style.display="none";
                 
                loop();
            };

simulationButton.onclick=function(){
inputType="simulation";
finalizeInterface(simulationCanvas.width,simulationCanvas.height);
 
videoCanvas.style.display ="none";
 
loop();
};


function finalizeInterface(width,height){
    segmentationCanvas.width =  width;
segmentationCanvas.height =  height;

distortionCanvas.width =  width;
distortionCanvas.height =  height;
mainInterface.style.display ="flex";
startPanel.style.display="none";

}
 


function getInputImageData(){
    let imgData= null;
    let metaData=null;

    if(inputType=="simulation"){
    metaData=updateSimulation();
    imgData = getSimulationImageData();}
    else if(inputType=="video") {
    
    const {width, height} = videoCanvas;
                const ctx = videoCanvas.getContext("2d",{willReadFrequently: true});
                ctx.drawImage(inputVideo,0,0);
                imgData = ctx.getImageData(0,0,width,height);
    }
    return {imgData,metaData};
}