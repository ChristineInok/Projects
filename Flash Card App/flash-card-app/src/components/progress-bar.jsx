import { useState } from "react";

export default function ProgressBar() {
    return (
        <div className="progress-bar-container">
            <div className="line"></div>
            <p className="percentage">{25}%</p>
            <p className="count">{5} of {20}</p>
        </div>
    )
}