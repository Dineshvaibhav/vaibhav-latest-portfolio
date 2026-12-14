import React from "react";
import Particles from "react-tsparticles";
import ParticleConfig from "./particle-config";

function ParticleBackground() {
    return (
        <Particles id="particles" className="particles-css" params={ParticleConfig} />
    );
}

export default React.memo(ParticleBackground);
