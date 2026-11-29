export default function ProcessStage({num, heading, desc}){
    return(
        <>

        <div class="process-stage-container"> 
            <div class="process-stage-num">{num}</div>
            <div class="process-stage-content">
                <div class="process-stage-heading">{heading}</div>
                <div class="process-stage-desc">{desc}</div>
            </div>
        </div>
        
        
        </>
    );
}