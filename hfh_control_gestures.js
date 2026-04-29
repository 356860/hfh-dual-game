window.__HFH_CONTROL_GESTURES__ = {
    version: "1.0.0",
    poseSwitchConfig: {
        enabled: true,
        allowDuringGame: false,
        holdMs: 1000,
        cooldownMs: 1800,
        conflictWindowMs: 260,
        minVisibility: 0.55,
        minArmAngle: 155,
        armRaiseRatio: 0.35,
        bothArmRaiseRatio: 0.32,
        otherArmDownRatio: 0.08,
        stableFrames: 6,
        maxLeanDeg: 20
    },
    poseSwitchRules: [
        {
            id: "both-arms-up",
            targetMode: "high-knees",
            label: "双手举高 1 秒",
            shortLabel: "双手举高",
            modeLabel: "高抬腿",
            kind: "both"
        },
        {
            id: "left-arm-up",
            targetMode: "side-slide",
            label: "左手举高 1 秒",
            shortLabel: "左手举高",
            modeLabel: "侧滑步",
            arm: "left",
            otherArm: "right",
            kind: "single"
        },
        {
            id: "right-arm-up",
            targetMode: "jumping-jacks",
            label: "右手举高 1 秒",
            shortLabel: "右手举高",
            modeLabel: "开合跳",
            arm: "right",
            otherArm: "left",
            kind: "single"
        }
    ]
};
