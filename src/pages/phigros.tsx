import {useState} from "react";

function findRKS (internalLevel: number, accuracy: number): number {
    if (accuracy < 70) {
        return 0.0;
    }
    return internalLevel * Math.pow((accuracy - 55) / 45, 2)
}

export default function Phigros () {
    const [trackDataStr, setTrackDataStr] = useState(
        {internalLevel: "15.0", accuracy: "100.00"}
    );
    const [trackDataNum, setTrackDataNum] = useState(
        {internalLevel: 15.0, accuracy: 100.0}
    );
    const [lastValidStr, setLastValidStr] = useState(
        {internalLevel: "15.0", accuracy: "100.00"}
    );
    const handleInternalLevel = (e: { target: { value: any; }; }) => {
        setTrackDataStr({...trackDataStr, internalLevel: e.target.value})
    };
    const handleAccuracy = (e: { target: { value: any; }; }) => {
        setTrackDataStr({...trackDataStr, accuracy: e.target.value});
    };
    const [trackResult, setTrackResult] = useState(
        {RKS: 15.0}
    )

    const validateInternalLevel = (e: {target: {value: string;};}) => {
        let inputStr: string = e.target.value;
        let inputNum: number = Number.parseFloat(inputStr);
        const lowerBound = 0.0;
        const upperBound = 99.9;

        if (!isNaN(inputNum)) {
            inputNum = Math.max(Math.min(Number.parseFloat(inputNum.toFixed(1)), upperBound), lowerBound);
            inputStr = inputNum.toFixed(1);

            setTrackDataStr({...trackDataStr, internalLevel: inputStr});
            setTrackDataNum({...trackDataNum, internalLevel: inputNum});
            setLastValidStr({...lastValidStr, internalLevel: inputStr});
        } else {
            inputNum = trackDataNum.internalLevel;
            setTrackDataStr({...trackDataStr, internalLevel: lastValidStr.internalLevel});
        }

        let RKSResult = findRKS(inputNum, trackDataNum.accuracy)
        setTrackResult({...trackResult, RKS: RKSResult});
    }

    const validateAccuracy = (e: { target: { value: string; }; }) => {
        let inputStr: string = e.target.value;
        let inputNum: number = Number.parseFloat(inputStr);
        const lowerBound = 0.0;
        const upperBound = 100.0;

        if (!isNaN(inputNum)) {
            inputNum = Math.max(Math.min(Number.parseFloat(inputNum.toFixed(2)), upperBound), lowerBound);
            inputStr = inputNum.toFixed(2);

            setTrackDataStr({...trackDataStr, accuracy: inputStr});
            setTrackDataNum({...trackDataNum, accuracy: inputNum});
            setLastValidStr({...lastValidStr, accuracy: inputStr});
        } else {
            inputNum = trackDataNum.accuracy;
            setTrackDataStr({...trackDataStr, accuracy: lastValidStr.accuracy});
        }

        let RKSResult = findRKS(trackDataNum.internalLevel, inputNum)
        setTrackResult({...trackResult, RKS: RKSResult});
    }

    return (
        <div className="cozy_card_container">
            <div className="cozy_card">
                <p className="cozy_card_title">Input</p>

                <div className="display_card_container">
                    <div className="display_card">
                        <label htmlFor="internalLevel" className="label_text">Internal Level</label>
                        <input id="internalLevel" value={trackDataStr.internalLevel} onChange={handleInternalLevel} onBlur={validateInternalLevel} />
                    </div>
                    <div className="display_card">
                        <label htmlFor="accuracy" className="label_text">% Accuracy</label>
                        <input id="accuracy" value={trackDataStr.accuracy} onChange={handleAccuracy} onBlur={validateAccuracy} />
                    </div>
                </div>
            </div>

            <div className="cozy_card">
                <div className="display_card_container">
                    <div className="display_card">
                        <p className="secondary label_text">Single Track RKS</p>

                        <p className="display_num">{trackResult.RKS.toFixed(4)}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}