import ProcessStage from "./ProcessStage";

export default function Process(){
    return (
        <>
        <div id="process-wrapper">
            <h2 className="process-section-title" id="process-section-title">
                Deployment Protocol
            </h2>
            
            <ProcessStage
                num={'01'} heading={'Login'} 
                desc={'Login with institution credentialss'}
            />
            <ProcessStage
                num={'02'} heading={'Browse & Select'} 
                desc={'Add items & update quantities in the Cart'}
            />
            <ProcessStage 
                num={'03'} heading={'Authentication'} 
                desc={'Verify student email & requested borrow duration'}
            />
            <ProcessStage 
                num={'04'} heading={'Token Generation'} 
                desc={'Get issued a secure Order Token after verification'}
            />
            <ProcessStage 
                num={'05'} heading={'Depot Claim'} 
                desc={'Bring token proof to physical depot and claim equipment'}
            />
            <ProcessStage 
                num={'06'} heading={'Usage & Return'} 
                desc={'Return gear within agreed duration'}
            />

        </div>
        </>
    );
}