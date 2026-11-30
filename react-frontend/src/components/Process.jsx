import ProcessStage from "./ProcessStage";

export default function Process({processList}){
    return (
        <>
        <div id="process-wrapper">
            <h2 className="process-section-title" id="process-section-title">
                Deployment Protocol
            </h2>
            
            { processList.map((stage) => (
                <ProcessStage 
                    num={stage.stageID}
                    heading={stage.heading}
                    desc={stage.desc}
                />
            ))
            }

        </div>
        </>
    );
}