window.__HFH_ACTION_LIBRARY__ = {
    version: "1.0.0",
    defaultMode: "high-knees",
    modeOrder: [
        "high-knees",
        "side-slide",
        "jumping-jacks",
        "squat-custom",
        "single-hop",
        "double-hop"
    ],
    exercises: {
        "high-knees": {
            id: "high-knees",
            label: "🦵 高抬腿",
            shortLabel: "高抬腿",
            selectLabel: "🦵 高抬腿",
            description: "左右交替快速抬膝，适合热身和节奏训练。",
            engineType: "high-knees",
            config: {
                upRatio: 0.62,
                downRatio: 0.48,
                minInterval: 80,
                peakHoldFrames: 1,
                qualityPeakRatio: 0.58,
                minLiftDiff: 0.10,
                minAnkleLift: 0.06,
                maxHipDropRatio: 0.18,
                minVisibility: 0.5,
                maxLeanDeg: 25
            }
        },
        "side-slide": {
            id: "side-slide",
            label: "↔️ 侧滑步",
            shortLabel: "侧滑步",
            selectLabel: "↔️ 侧滑步",
            description: "左右平移换向，适合横向移动和下肢控制训练。",
            engineType: "side-slide",
            config: {
                moveRatio: 0.4,
                resetRatio: 0.15,
                minInterval: 100,
                qualityMoveRatio: 0.5
            }
        },
        "jumping-jacks": {
            id: "jumping-jacks",
            label: "开合跳",
            shortLabel: "开合跳",
            selectLabel: "开合跳",
            description: "双手双脚同开同合，适合协调和心肺激活。",
            engineType: "jumping-jacks",
            config: {
                openLegRatio: 1.35,
                qualityLegRatio: 1.55,
                closeLegRatio: 0.92,
                countArmRaiseRatio: 0.38,
                qualityArmRaiseRatio: 0.50,
                armReturnRatio: 0.18,
                minArmAngle: 130,
                qualityArmAngle: 150,
                minInterval: 320,
                openHoldFrames: 1,
                closeHoldFrames: 2,
                syncWindowFrames: 4,
                qualitySyncFrames: 3,
                timeoutMs: 1050,
                minVisibility: 0.55,
                maxLeanDeg: 22
            }
        },
        "squat-custom": {
            id: "squat-custom",
            label: "🪑 深蹲",
            shortLabel: "深蹲",
            selectLabel: "🪑 深蹲",
            description: "自定义动作示例：通过膝关节角度完成深蹲计数。",
            engineType: "angle-cycle",
            feedbackText: "深蹲+1",
            summarySuggestion: "继续保持脚跟踩稳，蹲下去再站起来。",
            livePraisePool: [
                "深蹲节奏很好，继续蹲稳站起",
                "动作越来越稳了，继续保持",
                "这组深蹲做得不错，继续发力"
            ],
            config: {
                minVisibility: 0.55,
                minInterval: 520,
                readyAngle: 158,
                triggerAngle: 132,
                qualityTriggerAngle: 118,
                direction: "down-up",
                combineMode: "average",
                startupDelayMs: 900,
                readyHoldFrames: 3,
                triggerHoldFrames: 2,
                returnHoldFrames: 2,
                leftPoints: ["left_hip", "left_knee", "left_ankle"],
                rightPoints: ["right_hip", "right_knee", "right_ankle"],
                invalidMessage: "请站到镜头正中，保证下半身完整入镜。",
                qualityMessage: "再蹲低一点，站起时把腿伸直。",
                holdFrames: 1
            }
        },
        "single-hop": {
            id: "single-hop",
            label: "单脚跳",
            shortLabel: "单脚跳",
            selectLabel: "单脚跳",
            description: "自动识别左脚或右脚完成站稳、腾空、落地的单脚跳计数。",
            engineType: "jump-cycle",
            feedbackText: "单脚+1",
            summarySuggestion: "任选一只脚跳，落地站稳后再跳下一次，系统会自动判断左右脚。",
            livePraisePool: [
                "单脚跳得很稳，继续保持落地缓冲",
                "节奏不错，落地站稳后再起跳",
                "单脚控制越来越好了，继续稳住身体"
            ],
            config: {
                target: "auto",
                minVisibility: 0.55,
                startupDelayMs: 900,
                readyHoldFrames: 4,
                airborneHoldFrames: 2,
                landingHoldFrames: 3,
                minInterval: 650,
                ankleLiftRatio: 0.09,
                hipLiftRatio: 0.025,
                landingRatio: 0.045,
                qualityLiftRatio: 0.12,
                autoMinDominanceRatio: 0.025,
                syncWindowFrames: 3,
                invalidMessage: "请站到镜头正中，保证双脚完整入镜。",
                qualityMessage: "单脚再跳高一点，落地站稳后再继续。"
            }
        },
        "left-single-hop": {
            id: "left-single-hop",
            label: "左单脚跳",
            shortLabel: "左单脚跳",
            selectLabel: "左单脚跳",
            description: "左脚完成站稳、腾空、落地的单脚跳计数。",
            engineType: "jump-cycle",
            feedbackText: "左脚+1",
            summarySuggestion: "左脚落地要稳，膝盖微屈缓冲后再跳下一次。",
            livePraisePool: [
                "左脚跳得很稳，继续保持落地缓冲",
                "节奏不错，左脚落地后再起跳",
                "单脚控制越来越好了，继续稳住身体"
            ],
            config: {
                target: "left",
                minVisibility: 0.55,
                startupDelayMs: 900,
                readyHoldFrames: 4,
                airborneHoldFrames: 2,
                landingHoldFrames: 3,
                minInterval: 650,
                ankleLiftRatio: 0.09,
                hipLiftRatio: 0.025,
                landingRatio: 0.045,
                qualityLiftRatio: 0.12,
                maxOtherLiftRatio: 0.18,
                syncWindowFrames: 3,
                invalidMessage: "请站到镜头正中，保证双脚完整入镜。",
                qualityMessage: "左脚再跳高一点，落地站稳后再继续。"
            }
        },
        "right-single-hop": {
            id: "right-single-hop",
            label: "右单脚跳",
            shortLabel: "右单脚跳",
            selectLabel: "右单脚跳",
            description: "右脚完成站稳、腾空、落地的单脚跳计数。",
            engineType: "jump-cycle",
            feedbackText: "右脚+1",
            summarySuggestion: "右脚落地要稳，膝盖微屈缓冲后再跳下一次。",
            livePraisePool: [
                "右脚跳得很稳，继续保持落地缓冲",
                "节奏不错，右脚落地后再起跳",
                "单脚控制越来越好了，继续稳住身体"
            ],
            config: {
                target: "right",
                minVisibility: 0.55,
                startupDelayMs: 900,
                readyHoldFrames: 4,
                airborneHoldFrames: 2,
                landingHoldFrames: 3,
                minInterval: 650,
                ankleLiftRatio: 0.09,
                hipLiftRatio: 0.025,
                landingRatio: 0.045,
                qualityLiftRatio: 0.12,
                maxOtherLiftRatio: 0.18,
                syncWindowFrames: 3,
                invalidMessage: "请站到镜头正中，保证双脚完整入镜。",
                qualityMessage: "右脚再跳高一点，落地站稳后再继续。"
            }
        },
        "double-hop": {
            id: "double-hop",
            label: "双脚跳",
            shortLabel: "双脚跳",
            selectLabel: "双脚跳",
            description: "双脚同步腾空并稳定落地的跳跃计数。",
            engineType: "jump-cycle",
            feedbackText: "双脚+1",
            summarySuggestion: "双脚同时起跳同时落地，落地时注意屈膝缓冲。",
            livePraisePool: [
                "双脚同步很好，继续轻轻落地",
                "这次起跳很整齐，继续保持",
                "落地很稳，下一次继续同起同落"
            ],
            config: {
                target: "both",
                minVisibility: 0.55,
                startupDelayMs: 900,
                readyHoldFrames: 4,
                airborneHoldFrames: 2,
                landingHoldFrames: 3,
                minInterval: 650,
                ankleLiftRatio: 0.075,
                hipLiftRatio: 0.025,
                landingRatio: 0.045,
                qualityLiftRatio: 0.11,
                maxAsymmetryRatio: 0.08,
                syncWindowFrames: 3,
                invalidMessage: "请站到镜头正中，保证双脚完整入镜。",
                qualityMessage: "双脚尽量同时起跳、同时落地。"
            }
        }
    }
};
