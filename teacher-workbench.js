(function () {
    if (window.HFHTeacherWorkbench) return;

    const STORAGE_KEY = 'hfh_teacher_custom_actions_v1';
    const CUSTOM_TEMPLATE_MAP = {
        squat: {
            id: 'custom-squat',
            label: '自定义深蹲',
            shortLabel: '自定义深蹲',
            selectLabel: '🛠 自定义深蹲',
            feedbackText: '深蹲+1',
            summarySuggestion: '保持脚跟踩稳，蹲下去后再站直。',
            livePraisePool: ['这组深蹲很稳，继续保持', '动作已经出来了，再蹲稳一点', '节奏不错，继续把腿伸直'],
            config: {
                minVisibility: 0.55,
                minInterval: 520,
                readyAngle: 158,
                triggerAngle: 132,
                qualityTriggerAngle: 118,
                direction: 'down-up',
                combineMode: 'average',
                startupDelayMs: 900,
                readyHoldFrames: 3,
                triggerHoldFrames: 2,
                returnHoldFrames: 2,
                leftPoints: ['left_hip', 'left_knee', 'left_ankle'],
                rightPoints: ['right_hip', 'right_knee', 'right_ankle'],
                invalidMessage: '请站到镜头正中，保证下半身完整入镜。',
                qualityMessage: '再蹲低一点，站起时把腿伸直。'
            }
        },
        half_squat: {
            id: 'custom-half-squat',
            label: '自定义半蹲',
            shortLabel: '自定义半蹲',
            selectLabel: '🛠 自定义半蹲',
            feedbackText: '半蹲+1',
            summarySuggestion: '先轻轻下蹲，再稳稳站起。',
            livePraisePool: ['半蹲节奏很好，继续保持', '动作很稳，继续控制重心', '这组半蹲不错，继续做完整'],
            config: {
                minVisibility: 0.55,
                minInterval: 480,
                readyAngle: 164,
                triggerAngle: 144,
                qualityTriggerAngle: 136,
                direction: 'down-up',
                combineMode: 'average',
                startupDelayMs: 900,
                readyHoldFrames: 3,
                triggerHoldFrames: 2,
                returnHoldFrames: 2,
                leftPoints: ['left_hip', 'left_knee', 'left_ankle'],
                rightPoints: ['right_hip', 'right_knee', 'right_ankle'],
                invalidMessage: '请站到镜头正中，保证下半身完整入镜。',
                qualityMessage: '再下蹲一点，动作会更完整。'
            }
        },
        lunge: {
            id: 'custom-lunge',
            label: '自定义弓步蹲',
            shortLabel: '自定义弓步蹲',
            selectLabel: '🛠 自定义弓步蹲',
            feedbackText: '弓步+1',
            summarySuggestion: '前腿弯曲，后腿稳住，再站回原位。',
            livePraisePool: ['弓步很稳，继续保持', '这组动作不错，再把节奏做匀', '站起和下蹲都很清楚，继续'],
            config: {
                minVisibility: 0.55,
                minInterval: 560,
                readyAngle: 166,
                triggerAngle: 126,
                qualityTriggerAngle: 112,
                direction: 'down-up',
                combineMode: 'min',
                startupDelayMs: 900,
                readyHoldFrames: 3,
                triggerHoldFrames: 2,
                returnHoldFrames: 2,
                leftPoints: ['left_hip', 'left_knee', 'left_ankle'],
                rightPoints: ['right_hip', 'right_knee', 'right_ankle'],
                invalidMessage: '请站到镜头正中，保证腿部完整入镜。',
                qualityMessage: '下蹲时再稳一点，前腿角度更明显。'
            }
        },
        single_hop: {
            id: 'custom-single-hop',
            label: '自定义单脚跳',
            shortLabel: '自定义单脚跳',
            selectLabel: '🛠 自定义单脚跳',
            engineType: 'jump-cycle',
            feedbackText: '单脚+1',
            summarySuggestion: '任选一只脚跳，落地站稳后再跳下一次，系统会自动判断左右脚。',
            livePraisePool: ['单脚跳得很稳，继续保持', '落地很轻，下一次继续稳住', '单脚控制不错，继续'],
            config: {
                target: 'auto',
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
                invalidMessage: '请站到镜头正中，保证双脚完整入镜。',
                qualityMessage: '单脚再跳高一点，落地站稳后再继续。'
            }
        },
        left_hop: {
            id: 'custom-left-hop',
            label: '自定义左单脚跳',
            shortLabel: '自定义左单脚跳',
            selectLabel: '🛠 自定义左单脚跳',
            engineType: 'jump-cycle',
            feedbackText: '左脚+1',
            summarySuggestion: '左脚落地要稳，膝盖微屈缓冲后再跳下一次。',
            livePraisePool: ['左脚跳得很稳，继续保持', '落地很轻，下一次继续稳住', '左脚控制不错，继续'],
            config: {
                target: 'left',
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
                invalidMessage: '请站到镜头正中，保证双脚完整入镜。',
                qualityMessage: '左脚再跳高一点，落地站稳后再继续。'
            }
        },
        right_hop: {
            id: 'custom-right-hop',
            label: '自定义右单脚跳',
            shortLabel: '自定义右单脚跳',
            selectLabel: '🛠 自定义右单脚跳',
            engineType: 'jump-cycle',
            feedbackText: '右脚+1',
            summarySuggestion: '右脚落地要稳，膝盖微屈缓冲后再跳下一次。',
            livePraisePool: ['右脚跳得很稳，继续保持', '落地很轻，下一次继续稳住', '右脚控制不错，继续'],
            config: {
                target: 'right',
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
                invalidMessage: '请站到镜头正中，保证双脚完整入镜。',
                qualityMessage: '右脚再跳高一点，落地站稳后再继续。'
            }
        },
        double_hop: {
            id: 'custom-double-hop',
            label: '自定义双脚跳',
            shortLabel: '自定义双脚跳',
            selectLabel: '🛠 自定义双脚跳',
            engineType: 'jump-cycle',
            feedbackText: '双脚+1',
            summarySuggestion: '双脚同时起跳同时落地，落地时注意屈膝缓冲。',
            livePraisePool: ['双脚同步很好，继续保持', '这次起跳很整齐，继续', '落地很稳，继续同起同落'],
            config: {
                target: 'both',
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
                invalidMessage: '请站到镜头正中，保证双脚完整入镜。',
                qualityMessage: '双脚尽量同时起跳、同时落地。'
            }
        }
    };
    const BUILTIN_NOTES = {
        'high-knees': {
            title: '高抬腿',
            standard: '原地快速交替提膝，上体保持正直，支撑腿稳定，左右节奏清晰。',
            rules: ['保持上体正直', '抬膝接近髋部高度', '左右交替节奏清楚']
        },
        'side-slide': {
            title: '侧滑步',
            standard: '保持半蹲和重心稳定，向左右平移，回到中位后再换向。',
            rules: ['先回中再换向', '步幅要明显', '减少上下起伏']
        },
        'jumping-jacks': {
            title: '开合跳',
            standard: '双手双脚同开同合，双脚打开明显，双手向头顶方向上举。',
            rules: ['手脚同步', '双脚打开充分', '每次回并后再做下一次']
        },
        custom: {
            title: '自定义动作',
            standard: '当前工作台支持基于关节角度的循环动作，自定义后会保存到本机浏览器，并自动加入动作下拉列表。',
            rules: ['先选模板', '再调角度阈值', '导出后就能在课堂页面里直接使用']
        }
    };

    let domRefs = null;

    function deepClone(value) {
        return JSON.parse(JSON.stringify(value));
    }

    function getContext() {
        return window.HFH_CLASSROOM_CONTEXT || null;
    }

    function getSavedCustomActions() {
        try {
            const raw = window.localStorage.getItem(STORAGE_KEY);
            if (!raw) return [];
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
        } catch (error) {
            console.warn('读取自定义动作失败:', error);
            return [];
        }
    }

    function persistCustomActions(actions) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(actions));
    }

    function sanitizeActionId(value) {
        const text = String(value || '')
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9\u4e00-\u9fa5_-]+/g, '-')
            .replace(/^-+|-+$/g, '');
        return text || `custom-action-${Date.now()}`;
    }

    function parsePointList(value, fallback) {
        const items = String(value || '')
            .split(',')
            .map(item => item.trim())
            .filter(Boolean);
        return items.length === 3 ? items : fallback.slice();
    }

    function mergeActionsIntoLibrary(actions, options = {}) {
        const ctx = getContext();
        if (!ctx || !ctx.ACTION_LIBRARY) return false;
        const actionLibrary = ctx.ACTION_LIBRARY;
        if (!actionLibrary.exercises) actionLibrary.exercises = {};
        if (!Array.isArray(actionLibrary.modeOrder)) actionLibrary.modeOrder = [];

        actions.forEach(action => {
            if (!action || !action.id) return;
            actionLibrary.exercises[action.id] = action;
            if (!actionLibrary.modeOrder.includes(action.id)) {
                actionLibrary.modeOrder.push(action.id);
            }
        });

        if (options.refreshUi) {
            if (typeof window.renderModeOptions === 'function') window.renderModeOptions();
            if (typeof window.setCurrentMode === 'function') {
                window.setCurrentMode(options.preferredModeId || actions[actions.length - 1]?.id || actionLibrary.defaultMode || 'high-knees');
            }
            if (typeof window.resetStates === 'function') window.resetStates();
        }

        return true;
    }

    function applySavedCustomActions() {
        const actions = getSavedCustomActions();
        if (!actions.length) return false;
        return mergeActionsIntoLibrary(actions, { refreshUi: false });
    }

    function findActionById(actionId) {
        if (!actionId) return null;
        const saved = getSavedCustomActions();
        return saved.find(item => item.id === actionId) || null;
    }

    function getCurrentTemplateKey() {
        if (!domRefs) return 'squat';
        return domRefs.customTemplate.value || 'squat';
    }

    function setStatus(text, isError) {
        if (!domRefs) return;
        domRefs.aiStatus.textContent = text || '';
        domRefs.aiStatus.style.color = isError ? '#fca5a5' : '#93c5fd';
    }

    function setRules(items) {
        if (!domRefs) return;
        domRefs.ruleCount.textContent = items.length ? `(${items.length} 条)` : '';
        domRefs.rules.innerHTML = items.length
            ? items.map(item => `<div class="tp-rule-card">${item}</div>`).join('')
            : '<div class="tp-rule-card">当前没有可展示的规则。</div>';
    }

    function fillCustomFormFromAction(action) {
        if (!domRefs || !action) return;
        const config = action.config || {};
        domRefs.customLabel.value = action.label || '';
        domRefs.customId.value = action.id || '';
        domRefs.customFeedback.value = action.feedbackText || '';
        domRefs.customSummary.value = action.summarySuggestion || '';
        domRefs.customInvalid.value = config.invalidMessage || '';
        domRefs.customQuality.value = config.qualityMessage || '';
        domRefs.customDirection.value = config.direction || 'down-up';
        domRefs.customReady.value = Number(config.readyAngle ?? 160);
        domRefs.customTrigger.value = Number(config.triggerAngle ?? 120);
        domRefs.customQualityTrigger.value = Number(config.qualityTriggerAngle ?? config.triggerAngle ?? 110);
        domRefs.customStartupDelay.value = Number(config.startupDelayMs ?? 900);
        domRefs.customReadyFrames.value = Number(config.readyHoldFrames ?? config.holdFrames ?? 2);
        domRefs.customTriggerFrames.value = Number(config.triggerHoldFrames ?? 2);
        domRefs.customReturnFrames.value = Number(config.returnHoldFrames ?? 2);
        domRefs.customMinInterval.value = Number(config.minInterval ?? 500);
        domRefs.customLeftPoints.value = (config.leftPoints || []).join(', ');
        domRefs.customRightPoints.value = (config.rightPoints || []).join(', ');
    }

    function buildActionFromForm() {
        const template = CUSTOM_TEMPLATE_MAP[getCurrentTemplateKey()] || CUSTOM_TEMPLATE_MAP.squat;
        const config = template.config || {};
        const label = String(domRefs.customLabel.value || '').trim() || template.label;
        const id = sanitizeActionId(domRefs.customId.value || label);
        const engineType = template.engineType || 'angle-cycle';
        const baseConfig = engineType === 'jump-cycle'
            ? {
                ...config,
                minVisibility: 0.55,
                minInterval: Number(domRefs.customMinInterval.value || config.minInterval || 650),
                startupDelayMs: Number(domRefs.customStartupDelay.value || config.startupDelayMs || 900),
                readyHoldFrames: Number(domRefs.customReadyFrames.value || config.readyHoldFrames || 4),
                airborneHoldFrames: Number(domRefs.customTriggerFrames.value || config.airborneHoldFrames || 2),
                landingHoldFrames: Number(domRefs.customReturnFrames.value || config.landingHoldFrames || 3),
                invalidMessage: String(domRefs.customInvalid.value || '').trim() || config.invalidMessage || '请站到镜头正中，保证双脚完整入镜。',
                qualityMessage: String(domRefs.customQuality.value || '').trim() || config.qualityMessage || '动作还可以更标准。'
            }
            : {
                minVisibility: 0.55,
                minInterval: Number(domRefs.customMinInterval.value || config.minInterval || 500),
                readyAngle: Number(domRefs.customReady.value || config.readyAngle || 160),
                triggerAngle: Number(domRefs.customTrigger.value || config.triggerAngle || 120),
                qualityTriggerAngle: Number(domRefs.customQualityTrigger.value || config.qualityTriggerAngle || 110),
                direction: String(domRefs.customDirection.value || config.direction || 'down-up'),
                combineMode: config.combineMode || 'average',
                startupDelayMs: Number(domRefs.customStartupDelay.value || config.startupDelayMs || 900),
                readyHoldFrames: Number(domRefs.customReadyFrames.value || config.readyHoldFrames || config.holdFrames || 2),
                triggerHoldFrames: Number(domRefs.customTriggerFrames.value || config.triggerHoldFrames || 2),
                returnHoldFrames: Number(domRefs.customReturnFrames.value || config.returnHoldFrames || 2),
                leftPoints: parsePointList(domRefs.customLeftPoints.value, config.leftPoints || ['left_hip', 'left_knee', 'left_ankle']),
                rightPoints: parsePointList(domRefs.customRightPoints.value, config.rightPoints || ['right_hip', 'right_knee', 'right_ankle']),
                invalidMessage: String(domRefs.customInvalid.value || '').trim() || config.invalidMessage || '请站到镜头正中，保证身体完整入镜。',
                qualityMessage: String(domRefs.customQuality.value || '').trim() || config.qualityMessage || '动作还可以更标准。'
            };
        return {
            id,
            label,
            shortLabel: label,
            selectLabel: `🛠 ${label}`,
            description: `${label}：教师工作台创建的自定义动作。`,
            engineType,
            feedbackText: String(domRefs.customFeedback.value || '').trim() || template.feedbackText,
            summarySuggestion: String(domRefs.customSummary.value || '').trim() || template.summarySuggestion,
            livePraisePool: deepClone(template.livePraisePool || []),
            config: baseConfig
        };
    }

    function renderPresetInfo(presetKey) {
        const note = BUILTIN_NOTES[presetKey] || BUILTIN_NOTES.custom;
        domRefs.standardAction.textContent = note.title;
        domRefs.standardText.textContent = note.standard;
        setRules(note.rules || []);
    }

    function renderCustomBuilder(initialAction) {
        domRefs.aiBox.style.display = 'block';
        domRefs.standardAction.textContent = '自定义动作';
        domRefs.standardText.textContent = '当前支持按关节角度配置循环动作。保存后会自动加入动作下拉列表，并保存在本机浏览器中。';
        domRefs.rules.innerHTML = `
            <div class="tp-rule-card">
                <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">
                    <label>模板
                        <select id="tp-custom-template-select" class="tp-preset-select">
                            <option value="squat">深蹲</option>
                            <option value="half_squat">半蹲</option>
                            <option value="lunge">弓步蹲</option>
                            <option value="single_hop">单脚跳</option>
                            <option value="double_hop">双脚跳</option>
                        </select>
                    </label>
                    <label>动作名称
                        <input id="tp-custom-label" class="tp-ai-input" placeholder="例如：自定义深蹲">
                    </label>
                    <label>动作 ID
                        <input id="tp-custom-id" class="tp-ai-input" placeholder="例如：custom-squat">
                    </label>
                    <label>计数提示
                        <input id="tp-custom-feedback" class="tp-ai-input" placeholder="例如：深蹲+1">
                    </label>
                    <label>总结建议
                        <input id="tp-custom-summary" class="tp-ai-input" placeholder="例如：保持脚跟踩稳，蹲下去后再站直。">
                    </label>
                    <label>方向
                        <select id="tp-custom-direction" class="tp-preset-select">
                            <option value="down-up">down-up</option>
                            <option value="up-down">up-down</option>
                        </select>
                    </label>
                    <label>准备角度
                        <input id="tp-custom-ready" type="number" class="tp-ai-input" min="10" max="180">
                    </label>
                    <label>触发角度
                        <input id="tp-custom-trigger" type="number" class="tp-ai-input" min="10" max="180">
                    </label>
                    <label>优质角度
                        <input id="tp-custom-quality-trigger" type="number" class="tp-ai-input" min="10" max="180">
                    </label>
                    <label>启动保护(ms)
                        <input id="tp-custom-startup-delay" type="number" class="tp-ai-input" min="0" max="5000">
                    </label>
                    <label>准备保持帧
                        <input id="tp-custom-ready-frames" type="number" class="tp-ai-input" min="1" max="12">
                    </label>
                    <label>触发保持帧
                        <input id="tp-custom-trigger-frames" type="number" class="tp-ai-input" min="1" max="12">
                    </label>
                    <label>返回保持帧
                        <input id="tp-custom-return-frames" type="number" class="tp-ai-input" min="1" max="12">
                    </label>
                    <label>最小间隔(ms)
                        <input id="tp-custom-min-interval" type="number" class="tp-ai-input" min="100" max="5000">
                    </label>
                    <label>左侧关键点
                        <input id="tp-custom-left-points" class="tp-ai-input" placeholder="left_hip, left_knee, left_ankle">
                    </label>
                    <label>右侧关键点
                        <input id="tp-custom-right-points" class="tp-ai-input" placeholder="right_hip, right_knee, right_ankle">
                    </label>
                    <label>入镜提示
                        <input id="tp-custom-invalid" class="tp-ai-input" placeholder="请站到镜头正中，保证身体完整入镜。">
                    </label>
                    <label>质量提示
                        <input id="tp-custom-quality" class="tp-ai-input" placeholder="动作还可以更标准。">
                    </label>
                </div>
            </div>
        `;
        domRefs.ruleCount.textContent = '(可编辑)';
        domRefs.customTemplate = document.getElementById('tp-custom-template-select');
        domRefs.customLabel = document.getElementById('tp-custom-label');
        domRefs.customId = document.getElementById('tp-custom-id');
        domRefs.customFeedback = document.getElementById('tp-custom-feedback');
        domRefs.customSummary = document.getElementById('tp-custom-summary');
        domRefs.customDirection = document.getElementById('tp-custom-direction');
        domRefs.customReady = document.getElementById('tp-custom-ready');
        domRefs.customTrigger = document.getElementById('tp-custom-trigger');
        domRefs.customQualityTrigger = document.getElementById('tp-custom-quality-trigger');
        domRefs.customStartupDelay = document.getElementById('tp-custom-startup-delay');
        domRefs.customReadyFrames = document.getElementById('tp-custom-ready-frames');
        domRefs.customTriggerFrames = document.getElementById('tp-custom-trigger-frames');
        domRefs.customReturnFrames = document.getElementById('tp-custom-return-frames');
        domRefs.customMinInterval = document.getElementById('tp-custom-min-interval');
        domRefs.customLeftPoints = document.getElementById('tp-custom-left-points');
        domRefs.customRightPoints = document.getElementById('tp-custom-right-points');
        domRefs.customInvalid = document.getElementById('tp-custom-invalid');
        domRefs.customQuality = document.getElementById('tp-custom-quality');

        domRefs.customTemplate.addEventListener('change', () => {
            const template = CUSTOM_TEMPLATE_MAP[getCurrentTemplateKey()] || CUSTOM_TEMPLATE_MAP.squat;
            fillCustomFormFromAction(template);
            setStatus(`已切换到 ${template.label} 模板。`, false);
        });

        fillCustomFormFromAction(initialAction || CUSTOM_TEMPLATE_MAP.squat);
    }

    function ensurePanel() {
        if (domRefs) return domRefs;
        const host = document.getElementById('teacher-panel-host');
        const template = document.getElementById('teacher-panel-template');
        if (!host || !template) return null;
        const fragment = template.content.cloneNode(true);
        host.appendChild(fragment);
        domRefs = {
            host,
            backdrop: document.getElementById('tp-backdrop'),
            panel: document.getElementById('teacher-panel'),
            presetSelect: document.getElementById('tp-preset-select'),
            aiBox: document.getElementById('tp-ai-box'),
            aiInput: document.getElementById('tp-ai-input'),
            aiStatus: document.getElementById('tp-ai-status'),
            standardAction: document.getElementById('tp-standard-action'),
            standardText: document.getElementById('tp-standard-text'),
            rules: document.getElementById('tp-rules'),
            ruleCount: document.getElementById('tp-rule-count'),
            playBtn: document.getElementById('tp-play-btn'),
            timeLabel: document.getElementById('tp-time')
        };
        if (domRefs.backdrop) {
            domRefs.backdrop.addEventListener('click', () => workbench.close());
        }
        renderPresetInfo('high-knees');
        return domRefs;
    }

    const workbench = {
        open() {
            const refs = ensurePanel();
            if (!refs) return;
            const currentMode = (document.getElementById('mode-select') || {}).value || 'high-knees';
            const isBuiltinMode = currentMode === 'high-knees' || currentMode === 'side-slide' || currentMode === 'jumping-jacks';
            refs.presetSelect.value = isBuiltinMode ? currentMode : 'custom';
            refs.host.style.display = 'block';
            refs.backdrop.style.display = 'block';
            refs.panel.style.display = 'flex';
            refs.panel.classList?.add('open');
            this.loadSelectedPreset();
        },
        close() {
            const refs = ensurePanel();
            if (!refs) return;
            refs.host.style.display = 'none';
            refs.backdrop.style.display = 'none';
            refs.panel.style.display = 'none';
            refs.panel.classList?.remove('open');
        },
        loadSelectedPreset() {
            const refs = ensurePanel();
            if (!refs) return;
            const preset = refs.presetSelect.value || 'high-knees';
            if (preset === 'custom') {
                const saved = getSavedCustomActions();
                renderCustomBuilder(saved[saved.length - 1] || CUSTOM_TEMPLATE_MAP.squat);
                setStatus('可以直接编辑参数，然后点击“导出规则包”保存为课堂自定义动作。', false);
                return;
            }
            refs.aiBox.style.display = 'none';
            renderPresetInfo(preset);
            setStatus(`当前查看的是 ${BUILTIN_NOTES[preset]?.title || '内置动作'}。`, false);
        },
        applyAiSuggestion() {
            const refs = ensurePanel();
            if (!refs) return;
            const text = String(refs.aiInput.value || '').trim();
            if (!text) {
                setStatus('先输入想探究的动作名称，例如“弓步蹲”或“半蹲”。', true);
                return;
            }
            refs.presetSelect.value = 'custom';
            const nextTemplate = /弓步/.test(text) ? 'lunge' : /半蹲/.test(text) ? 'half_squat' : 'squat';
            renderCustomBuilder(CUSTOM_TEMPLATE_MAP[nextTemplate]);
            domRefs.customTemplate.value = nextTemplate;
            const template = CUSTOM_TEMPLATE_MAP[nextTemplate];
            fillCustomFormFromAction(template);
            if (!domRefs.customLabel.value || domRefs.customLabel.value.startsWith('自定义')) {
                domRefs.customLabel.value = text;
            }
            if (!domRefs.customId.value || domRefs.customId.value.startsWith('custom-')) {
                domRefs.customId.value = sanitizeActionId(text);
            }
            setStatus(`已根据“${text}”生成一份可编辑草稿，你可以直接调整角度阈值后导出。`, false);
        },
        exportCurrentAction() {
            const refs = ensurePanel();
            if (!refs) return;
            if (refs.presetSelect.value !== 'custom') {
                setStatus('请先切到“自定义拓展 (AI)”再导出。', true);
                return;
            }
            const action = buildActionFromForm();
            const saved = getSavedCustomActions().filter(item => item.id !== action.id);
            saved.push(action);
            persistCustomActions(saved);
            mergeActionsIntoLibrary([action], { refreshUi: true, preferredModeId: action.id });
            setStatus(`已保存自定义动作“${action.label}”，并加入课堂动作列表。`, false);
        },
        pickVideo() {
            setStatus('当前版本先支持“参数建模型”的自定义动作创建，视频自动分析入口下一步可以继续补。', false);
        },
        toggleVideo() {
            const refs = ensurePanel();
            if (!refs) return;
            refs.playBtn.textContent = '▶';
            refs.timeLabel.textContent = '00:00 / 00:00';
            setStatus('当前版本未启用视频播放分析。你可以先用右侧参数表创建自定义动作。', false);
        },
        applySavedCustomActions
    };

    window.HFHTeacherWorkbench = workbench;
    window.exitTeacherMode = () => workbench.close();
    window.tpLoadPreset = () => workbench.loadSelectedPreset();
    window.tpAskAI = () => workbench.applyAiSuggestion();
    window.tpPickVideo = () => workbench.pickVideo();
    window.tpTogglePlay = () => workbench.toggleVideo();
    window.tpExport = () => workbench.exportCurrentAction();
})();
