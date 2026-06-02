document.addEventListener("DOMContentLoaded", () => {
    // -------------------------------------------------------------
    // SELECTORS & UI BINDINGS
    // -------------------------------------------------------------
    // General Telemetry
    const uptimeDisplay = document.getElementById("uptime-display");
    const statBalance = document.getElementById("stat-balance");
    const statIncome = document.getElementById("stat-income");
    const statExpense = document.getElementById("stat-expense");
    const statGoalVal = document.getElementById("stat-goal-val");
    const statGoalPercentage = document.getElementById("stat-goal-percentage");
    const goalProgressFill = document.getElementById("goal-progress-fill");
    
    const incomePercentage = document.getElementById("income-percentage");
    const expenseRatio = document.getElementById("expense-ratio");
    
    // Console Ledger
    const terminalLogs = document.getElementById("terminal-logs");
    const btnClear = document.getElementById("btn-clear");
    const terminalFilter = document.getElementById("terminal-filter");
    
    // Chart SVG
    const waveSvg = document.getElementById("wave-svg");
    const waveStroke = document.getElementById("wave-stroke");
    const waveArea = document.getElementById("wave-area");
    const waveContainer = document.getElementById("wave-container");
    
    // Quick / Custom Input Transactions
    const txDesc = document.getElementById("tx-desc");
    const txVal = document.getElementById("tx-val");
    const txType = document.getElementById("tx-type");
    const txCat = document.getElementById("tx-cat");
    const btnFire = document.getElementById("btn-fire");
    
    // Dashboard Controls
    const themeDots = document.querySelectorAll(".accent-picker-dot");
    const btnToggleSim = document.getElementById("btn-toggle-sim");
    const btnInjectIncome = document.getElementById("btn-inject-income");
    const btnInjectExpense = document.getElementById("btn-inject-expense");

    // SPA Views
    const navLinks = document.querySelectorAll(".nav-link-item");
    const appViews = document.querySelectorAll(".app-view");

    // View: Poupança & Metas
    const statsTotalSaved = document.getElementById("stats-total-saved");
    const statsActiveGoals = document.getElementById("stats-active-goals");
    const goalsContainer = document.getElementById("goals-container");
    const goalNameInput = document.getElementById("goal-name");
    const goalTargetInput = document.getElementById("goal-target");
    const goalCategorySelect = document.getElementById("goal-category");
    const btnCreateGoal = document.getElementById("btn-create-goal");

    // View: Relatórios
    const reportNetBalance = document.getElementById("report-net-balance");
    const reportHealthBadge = document.getElementById("report-health-badge");
    const reportMonthsBody = document.getElementById("report-months-body");
    const categoryBreakdownContainer = document.getElementById("category-breakdown-container");
    const btnExportCsv = document.getElementById("btn-export-csv");
    const reportAvgIncome = document.getElementById("report-avg-income");
    const reportAvgExpense = document.getElementById("report-avg-expense");
    const reportRunwayVal = document.getElementById("report-runway-val");
    const reportRunwayStatus = document.getElementById("report-runway-status");

    // View: Configurações
    const configBaseIncome = document.getElementById("config-base-income");
    const configBaseExpense = document.getElementById("config-base-expense");
    const btnSaveConfig = document.getElementById("btn-save-config");
    const configSimInterval = document.getElementById("config-sim-interval");
    const btnResetFactory = document.getElementById("btn-reset-factory");
    const btnInjectHistory = document.getElementById("btn-inject-history");

    // Upgrade Selectors
    const portfolioSelector = document.getElementById("portfolio-selector");
    const btnExportBackup = document.getElementById("btn-export-backup");
    const inputImportBackup = document.getElementById("input-import-backup");
    const btnTriggerImport = document.getElementById("btn-trigger-import");
    const importFileName = document.getElementById("import-file-name");
    const dashboardInsightsContainer = document.getElementById("dashboard-insights-container");

    // -------------------------------------------------------------
    // STATE MANAGEMENT & LOCALSTORAGE PERSISTENCE
    // -------------------------------------------------------------
    const DEFAULT_EMPRESA_STATE = {
        initialIncome: 12000,
        initialExpense: 3400,
        transactions: [
            { id: "mock1", desc: "Assinatura Stripe SaaS Inflow", value: 3800, type: "receita", cat: "SaaS", date: new Date(2026, 4, 15).toISOString() },
            { id: "mock2", desc: "Hospedagem AWS Node", value: 350, type: "despesa", cat: "Servidores", date: new Date(2026, 4, 18).toISOString() },
            { id: "mock3", desc: "Assinatura Copilot AI", value: 110, type: "despesa", cat: "SaaS", date: new Date(2026, 4, 22).toISOString() },
            { id: "mock4", desc: "Venda Módulo Autenticação", value: 850, type: "receita", cat: "Freelance", date: new Date(2026, 5, 1).toISOString() }
        ],
        goals: [
            { id: "goal-macbook", name: "MacBook Pro M3 Max", target: 15000, saved: 8500, cat: "Trabalho", deadline: "2026-12", priority: "Alta" }
        ],
        budgets: {
            "SaaS": 1000,
            "Servidores": 2000,
            "Freelance": 0,
            "Alimentação": 500,
            "Investimentos": 3000,
            "Lazer": 300
        },
        pinnedGoalId: "goal-macbook",
        accentColor: "emerald",
        autoSimActive: false,
        simInterval: 5000
    };

    const DEFAULT_PESSOAL_STATE = {
        initialIncome: 5000,
        initialExpense: 1800,
        transactions: [
            { id: "mock-p1", desc: "Salário Mensal CLT", value: 4500, type: "receita", cat: "Freelance", date: new Date(2026, 4, 1).toISOString() },
            { id: "mock-p2", desc: "Aluguel Apartamento", value: 1200, type: "despesa", cat: "Servidores", date: new Date(2026, 4, 5).toISOString() },
            { id: "mock-p3", desc: "Supermercado Mensal", value: 450, type: "despesa", cat: "Alimentação", date: new Date(2026, 4, 10).toISOString() },
            { id: "mock-p4", desc: "Cinema e Lazer Final de Semana", value: 150, type: "despesa", cat: "Lazer", date: new Date(2026, 4, 15).toISOString() }
        ],
        goals: [
            { id: "goal-viagem", name: "Viagem de Férias", target: 5000, saved: 1200, cat: "Lazer", deadline: "2027-02", priority: "Média" }
        ],
        budgets: {
            "SaaS": 200,
            "Servidores": 100,
            "Freelance": 0,
            "Alimentação": 800,
            "Investimentos": 1000,
            "Lazer": 500
        },
        pinnedGoalId: "goal-viagem",
        accentColor: "cyan",
        autoSimActive: false,
        simInterval: 5000
    };

    // Load active portfolio
    let currentPortfolio = localStorage.getItem("apex_current_portfolio") || "Empresa";
    
    // Legacy state migration (if exists, migrate to Empresa)
    const legacyState = localStorage.getItem("apex_state");
    if (legacyState) {
        try {
            const parsedLegacy = JSON.parse(legacyState);
            localStorage.setItem("apex_state_Empresa", JSON.stringify(parsedLegacy));
            localStorage.removeItem("apex_state");
        } catch(e) {
            console.error("Erro na migração de estado legado:", e);
        }
    }

    let state = JSON.parse(localStorage.getItem("apex_state_" + currentPortfolio));
    
    if (!state) {
        state = currentPortfolio === "Empresa" ? DEFAULT_EMPRESA_STATE : DEFAULT_PESSOAL_STATE;
        localStorage.setItem("apex_state_" + currentPortfolio, JSON.stringify(state));
    }

    // Ensure budgets are defined
    if (!state.budgets) {
        state.budgets = {
            "SaaS": 1000,
            "Servidores": 2000,
            "Freelance": 0,
            "Alimentação": 500,
            "Investimentos": 3000,
            "Lazer": 300
        };
    }

    // Schema Migration / Backward Compatibility Checks
    if (state.goals && state.goals.length > 0) {
        if (!state.pinnedGoalId) {
            state.pinnedGoalId = state.goals[0].id;
        }
        state.goals.forEach(g => {
            if (!g.priority) g.priority = "Média";
            if (g.deadline === undefined) g.deadline = "";
        });
    }

    const saveState = () => {
        localStorage.setItem("apex_state_" + currentPortfolio, JSON.stringify(state));
    };

    // -------------------------------------------------------------
    // TELEMETRY UPTIME COUNTER
    // -------------------------------------------------------------
    let startTime = Date.now();
    const updateUptime = () => {
        const diffMs = Date.now() - startTime;
        const diffSecs = Math.floor(diffMs / 1000);
        const hours = Math.floor(diffSecs / 3600).toString().padStart(2, "0");
        const minutes = Math.floor((diffSecs % 3600) / 60).toString().padStart(2, "0");
        const seconds = (diffSecs % 60).toString().padStart(2, "0");
        uptimeDisplay.textContent = `Uptime: ${hours}:${minutes}:${seconds}`;
    };
    setInterval(updateUptime, 1000);

    const formatCurrency = (value) => {
        return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    };

    // -------------------------------------------------------------
    // SPA NAVIGATION ROUTING
    // -------------------------------------------------------------
    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove("active"));
            link.classList.add("active");
            
            const targetViewId = link.id.replace("nav-", "view-");
            appViews.forEach(view => {
                view.classList.remove("active");
                if (view.id === targetViewId) {
                    view.classList.add("active");
                }
            });
            
            // Trigger specific visual rendering logic per tab
            if (targetViewId === "view-dashboard") {
                setTimeout(drawChart, 100);
            } else if (targetViewId === "view-metas") {
                renderGoals();
            } else if (targetViewId === "view-relatorios") {
                renderReports();
            } else if (targetViewId === "view-config") {
                loadConfigForm();
            }
        });
    });

    // -------------------------------------------------------------
    // FINANCIAL TELEMETRY HELPERS (DEADLINES & RECOMMENDATIONS)
    // -------------------------------------------------------------
    const calculateMonthlySuggestion = (goal) => {
        if (!goal.deadline) return null;
        
        const now = new Date();
        const deadlineParts = goal.deadline.split("-");
        if (deadlineParts.length < 2) return null;
        
        const deadlineDate = new Date(parseInt(deadlineParts[0]), parseInt(deadlineParts[1]) - 1, 28);
        
        const diffMs = deadlineDate - now;
        const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
        
        if (diffDays <= 0) return "Prazo encerrado!";
        
        const diffMonths = Math.max(diffMs / (1000 * 60 * 60 * 24 * 30.4375), 0.5); // Average month length
        const remainingVal = goal.target - goal.saved;
        if (remainingVal <= 0) return "Meta atingida! 🎉";
        
        const suggest = Math.ceil(remainingVal / diffMonths);
        return `Aporte sugerido: ${formatCurrency(suggest)}/mês`;
    };

    const formatDeadline = (deadlineStr) => {
        if (!deadlineStr) return "Sem prazo";
        const parts = deadlineStr.split("-");
        if (parts.length < 2) return "Sem prazo";
        const date = new Date(parts[0], parts[1] - 1);
        return date.toLocaleString("pt-BR", { month: "short", year: "2-digit" });
    };

    // -------------------------------------------------------------
    // GENERAL METRICS COMPILER
    // -------------------------------------------------------------
    const updateFinancialMetrics = () => {
        let totalIncome = state.initialIncome; 
        let totalExpense = state.initialExpense; 

        state.transactions.forEach(tx => {
            if (tx.type === "receita") {
                totalIncome += tx.value;
            } else {
                totalExpense += tx.value;
            }
        });

        const currentBalance = totalIncome - totalExpense;

        // Dashboard values
        statBalance.textContent = formatCurrency(currentBalance);
        statIncome.textContent = formatCurrency(totalIncome);
        statExpense.textContent = formatCurrency(totalExpense);

        // General dynamic aggregated goal progress displaying on dashboard
        if (state.goals.length > 0) {
            let totalSaved = 0;
            let totalTarget = 0;
            state.goals.forEach(g => {
                totalSaved += g.saved;
                totalTarget += g.target;
            });

            statGoalVal.textContent = formatCurrency(totalSaved);
            const percentage = totalTarget > 0 ? Math.min(Math.max(Math.round((totalSaved / totalTarget) * 100), 0), 100) : 0;
            statGoalPercentage.textContent = `${percentage}%`;
            goalProgressFill.style.width = `${percentage}%`;
            
            // Neon emerald-cyan visual glow for consolidated reserve
            goalProgressFill.style.background = "linear-gradient(90deg, var(--accent), var(--status-goal))";
            goalProgressFill.style.boxShadow = "0 0 10px rgba(var(--accent-rgb), 0.4)";
            
            // Update featured goal label dynamically
            const labelContainer = document.querySelector(".stat-card:nth-child(4) .stat-header span");
            if (labelContainer) {
                labelContainer.textContent = "RESERVA EM METAS (TOTAL)";
            }
            
            const targetSubSpan = document.getElementById("stat-goal-total-text");
            if (targetSubSpan) {
                targetSubSpan.innerHTML = `Meta Global: ${formatCurrency(totalTarget)} <span style="color: var(--text-muted); font-size: 0.72rem; margin-left: 0.35rem;">[${state.goals.length} ativas]</span>`;
            }
        } else {
            statGoalVal.textContent = formatCurrency(0);
            statGoalPercentage.textContent = "0%";
            goalProgressFill.style.width = "0%";
            const labelContainer = document.querySelector(".stat-card:nth-child(4) .stat-header span");
            if (labelContainer) labelContainer.textContent = "SEM METAS ATIVAS";
            
            const targetSubSpan = document.getElementById("stat-goal-total-text");
            if (targetSubSpan) targetSubSpan.innerHTML = "Meta Global: R$ 0,00";
        }

        // Percentage increments and burn rates
        const incPercent = state.initialIncome > 0 ? ((totalIncome - state.initialIncome) / state.initialIncome) * 100 : 0;
        incomePercentage.textContent = `+${incPercent.toFixed(1)}%`;

        const expRatio = totalIncome > 0 ? (totalExpense / totalIncome) * 100 : 0;
        expenseRatio.textContent = `${expRatio.toFixed(1)}%`;

        // Render compact active goals on dashboard
        renderDashboardGoals();
    };

    // -------------------------------------------------------------
    // RENDER ALL ACTIVE GOALS IN THE DASHBOARD VIEW
    // -------------------------------------------------------------
    const renderDashboardGoals = () => {
        const dbContainer = document.getElementById("dashboard-goals-container");
        const dbCounter = document.getElementById("dashboard-goals-counter");
        
        if (!dbContainer || !dbCounter) return;

        dbContainer.innerHTML = "";

        if (state.goals.length === 0) {
            dbCounter.textContent = "0 Metas";
            dbContainer.innerHTML = `
                <div style="grid-column: 1 / -1; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 1.5rem; text-align: center; gap: 0.5rem; width: 100%;">
                    <span style="font-size: 0.85rem; color: var(--text-secondary); opacity: 0.8;">Nenhum objetivo de poupança cadastrado.</span>
                    <button class="simulation-switch-btn" id="btn-dashboard-go-goals" style="font-size: 0.75rem; padding: 0.4rem 0.75rem; margin-top: 0.25rem;">
                        <span>+ Cadastrar Nova Meta</span>
                    </button>
                </div>
            `;
            
            const goGoalsBtn = document.getElementById("btn-dashboard-go-goals");
            if (goGoalsBtn) {
                goGoalsBtn.addEventListener("click", (e) => {
                    e.stopPropagation();
                    const navMetas = document.getElementById("nav-metas");
                    if (navMetas) navMetas.click();
                });
            }
            return;
        }

        dbCounter.textContent = `${state.goals.length} Meta${state.goals.length > 1 ? 's' : ''}`;

        state.goals.forEach(goal => {
            const percent = Math.min(Math.round((goal.saved / goal.target) * 100), 100);
            
            const card = document.createElement("div");
            card.className = "dashboard-goal-card";
            if (percent >= 100) {
                card.classList.add("goal-completed-glow");
            }

            card.innerHTML = `
                <div class="dashboard-goal-card-header">
                    <span class="dashboard-goal-card-title" title="${goal.name}" style="font-size: 0.88rem; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 140px;">${goal.name}</span>
                    <span class="goal-card-tag" style="font-size: 0.65rem; padding: 0.1rem 0.35rem; white-space: nowrap;">${percent >= 100 ? "🏆 PRONTO" : goal.cat}</span>
                </div>
                <div class="dashboard-goal-card-value" style="display: flex; justify-content: space-between; font-size: 0.76rem; color: var(--text-secondary);">
                    <span>${formatCurrency(goal.saved).replace(",00", "")} / ${formatCurrency(goal.target).replace(",00", "")}</span>
                    <span class="dashboard-goal-card-pct" style="font-weight: 700; color: ${percent >= 100 ? 'var(--status-income)' : 'var(--accent)'};">${percent}%</span>
                </div>
                <div class="dashboard-goal-card-bar-bg" style="width: 100%; height: 4px; background: rgba(255,255,255,0.04); border-radius: var(--border-radius-sm); overflow: hidden; margin-top: 0.2rem;">
                    <div class="dashboard-goal-card-bar-fill" id="db-fill-${goal.id}" style="height: 100%; width: ${percent}%; transition: width 0.8s ease-in-out;"></div>
                </div>
            `;

            // Adjust bar colors dynamically inside dashboard compact cards based on priority & completion
            const fillBar = card.querySelector(`#db-fill-${goal.id}`);
            if (fillBar) {
                if (percent >= 100) {
                    fillBar.style.background = "linear-gradient(90deg, var(--status-income), #34d399)";
                } else if (goal.priority === "Alta") {
                    fillBar.style.background = "linear-gradient(90deg, var(--accent), var(--status-goal))";
                } else if (goal.priority === "Média") {
                    fillBar.style.background = "linear-gradient(90deg, #eab308, #fbbf24)";
                } else {
                    fillBar.style.background = "linear-gradient(90deg, #a855f7, #c084fc)";
                }
            }

            // Click card to navigate directly to management tab
            card.style.cursor = "pointer";
            card.addEventListener("click", () => {
                const navMetas = document.getElementById("nav-metas");
                if (navMetas) navMetas.click();
            });

            dbContainer.appendChild(card);
        });

        // Trigger insights compilation dynamically
        generateInsights();
    };

    // -------------------------------------------------------------
    // GENERATE AI FINANCIAL INSIGHTS & RECOMMENDATIONS
    // -------------------------------------------------------------
    const generateInsights = () => {
        const container = document.getElementById("dashboard-insights-container");
        if (!container) return;

        container.innerHTML = "";

        let totalIncome = state.initialIncome;
        let totalExpense = state.initialExpense;
        const categoryMonthlyExpenses = {};

        state.transactions.forEach(tx => {
            if (tx.type === "receita") {
                totalIncome += tx.value;
            } else {
                totalExpense += tx.value;
                categoryMonthlyExpenses[tx.cat] = (categoryMonthlyExpenses[tx.cat] || 0) + tx.value;
            }
        });

        const currentBalance = totalIncome - totalExpense;
        const expRatio = totalIncome > 0 ? (totalExpense / totalIncome) * 100 : 0;
        
        // Group transactions by month to compute averages
        const monthsData = Array.from({ length: 12 }, () => ({ income: 0, expense: 0 }));
        monthsData[0].income = state.initialIncome;
        monthsData[0].expense = state.initialExpense;
        
        state.transactions.forEach(tx => {
            const mIdx = new Date(tx.date).getMonth();
            if (tx.type === "receita") {
                monthsData[mIdx].income += tx.value;
            } else {
                monthsData[mIdx].expense += tx.value;
            }
        });
        
        const populatedMonths = monthsData.filter(m => m.income > 0 || m.expense > 0).length || 1;
        const avgExp = totalExpense / populatedMonths;
        const runway = avgExp > 0 ? currentBalance / avgExp : 99;

        const insights = [];

        // Rule 1: Burn Rate / Cash Health
        if (expRatio > 80) {
            insights.push({
                type: "danger",
                title: "Alta Queima de Caixa",
                desc: `Suas despesas representam ${expRatio.toFixed(1)}% das receitas. É altamente recomendável auditar assinaturas SaaS e gastos de infraestrutura neste perfil de carteira.`
            });
        } else if (expRatio <= 40 && totalIncome > state.initialIncome) {
            insights.push({
                type: "success",
                title: "Margem Operacional Saudável",
                desc: `Excelente! Suas despesas ocupam apenas ${expRatio.toFixed(1)}% do seu faturamento acumulado. Momento propício para aportes em investimentos ou expansão.`
            });
        }

        // Rule 2: Runway / Safety
        if (runway < 3) {
            insights.push({
                type: "danger",
                title: "Runway Crítico Detectado",
                desc: `Seu caixa disponível cobre apenas ${runway.toFixed(1)} meses de custos operacionais médios. Considere cortar despesas imediatamente para alongar o caixa.`
            });
        } else if (runway >= 12 && avgExp > 0) {
            insights.push({
                type: "success",
                title: "Autonomia Financeira Robusta",
                desc: `Sua empresa possui um Runway de ${runway.toFixed(1)} meses. Isso garante alta resiliência contra oscilações de mercado e calotes de clientes.`
            });
        }

        // Rule 3: Budgets Exceeded (Orçamentos Estourados)
        if (state.budgets) {
            Object.keys(state.budgets).forEach(cat => {
                const limit = state.budgets[cat];
                if (limit > 0) {
                    const spent = categoryMonthlyExpenses[cat] || 0;
                    if (spent > limit) {
                        insights.push({
                            type: "warning",
                            title: `Orçamento Estourado: ${cat}`,
                            desc: `O limite de gastos definido para a categoria '${cat}' era de ${formatCurrency(limit)}, mas os custos acumulados atingiram ${formatCurrency(spent)}.`
                        });
                    }
                }
            });
        }

        // Rule 4: Goals Deadlines & suggested contributions
        state.goals.forEach(goal => {
            const percent = Math.min(Math.round((goal.saved / goal.target) * 100), 100);
            if (percent < 100 && goal.deadline) {
                const suggest = calculateMonthlyContributionInsight(goal);
                if (suggest && !suggest.includes("Prazo encerrado") && !suggest.includes("Meta atingida")) {
                    insights.push({
                        type: "info",
                        title: `Meta: ${goal.name}`,
                        desc: `Para atingir o objetivo no prazo definido, recomenda-se alocar mensalmente o valor sugerido de ${suggest.replace("Aporte sugerido: ", "")}.`
                    });
                }
            }
        });

        // Default fallback insight
        if (insights.length === 0) {
            insights.push({
                type: "info",
                title: "Estabilidade Operacional",
                desc: "Parabéns! Sua contabilidade não apresenta anomalias de queima de caixa, estouro de orçamentos ou metas fora do prazo neste perfil."
            });
        }

        // Render the top 3 critical insights on the dashboard
        insights.slice(0, 3).forEach(ins => {
            const card = document.createElement("div");
            card.className = "insight-card";
            
            let iconSvg = "";
            if (ins.type === "danger") {
                iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>`;
            } else if (ins.type === "success") {
                iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`;
            } else if (ins.type === "warning") {
                iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>`;
            } else {
                iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`;
            }

            card.innerHTML = `
                <div class="insight-icon-wrapper ${ins.type}">
                    ${iconSvg}
                </div>
                <div class="insight-content">
                    <span class="insight-title">${ins.title}</span>
                    <span class="insight-desc">${ins.desc}</span>
                </div>
            `;
            container.appendChild(card);
        });
    };

    const calculateMonthlyContributionInsight = (goal) => {
        if (!goal.deadline) return null;
        
        const now = new Date();
        const deadlineParts = goal.deadline.split("-");
        if (deadlineParts.length < 2) return null;
        
        const deadlineDate = new Date(parseInt(deadlineParts[0]), parseInt(deadlineParts[1]) - 1, 28);
        
        const diffMs = deadlineDate - now;
        const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
        
        if (diffDays <= 0) return "Prazo encerrado!";
        
        const diffMonths = Math.max(diffMs / (1000 * 60 * 60 * 24 * 30.4375), 0.5); // Average month length
        const remainingVal = goal.target - goal.saved;
        if (remainingVal <= 0) return "Meta atingida! 🎉";
        
        const suggest = Math.ceil(remainingVal / diffMonths);
        return `Aporte sugerido: ${formatCurrency(suggest)}/mês`;
    };

    // -------------------------------------------------------------
    // BEZIER WAVE CHART DRAWING SYSTEM (WITH 30-DAY FORECAST PATH)
    // -------------------------------------------------------------
    const getBalanceHistory = () => {
        let runningBalance = state.initialIncome - state.initialExpense;
        const history = [runningBalance];
        
        state.transactions.forEach(tx => {
            if (tx.type === "receita") {
                runningBalance += tx.value;
            } else {
                runningBalance -= tx.value;
            }
            history.push(runningBalance);
        });

        if (history.length > 20) {
            return history.slice(history.length - 20);
        }
        
        // Populate standard visual buffer if we have very few elements
        while (history.length < 5) {
            history.unshift(history[0] - 300);
        }
        
        return history;
    };

    const drawChart = () => {
        if (!waveContainer || !waveSvg) return;
        const width = waveContainer.clientWidth;
        const height = waveContainer.clientHeight;
        
        if (width === 0 || height === 0) return;

        waveSvg.setAttribute("viewBox", `0 0 ${width} ${height}`);

        const balanceHistory = getBalanceHistory();
        const pointsCount = balanceHistory.length;
        const stepX = width / (pointsCount - 1);
        
        const maxVal = Math.max(...balanceHistory, 12000);
        const minVal = Math.min(...balanceHistory, 5000);
        const range = maxVal - minVal;

        const coords = balanceHistory.map((val, idx) => {
            const x = idx * stepX;
            const normalizedY = range === 0 ? 0.5 : (val - minVal) / range;
            const y = height - 15 - (normalizedY * (height - 30));
            return { x, y };
        });

        let strokeD = "";
        let areaD = "";

        if (coords.length > 0) {
            strokeD = `M ${coords[0].x} ${coords[0].y}`;
            
            for (let i = 0; i < coords.length - 1; i++) {
                const p0 = coords[i];
                const p1 = coords[i+1];
                
                const cpX1 = p0.x + (p1.x - p0.x) / 2;
                const cpY1 = p0.y;
                const cpX2 = p0.x + (p1.x - p0.x) / 2;
                const cpY2 = p1.y;
                
                strokeD += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${p1.x} ${p1.y}`;
            }

            areaD = strokeD + ` L ${width} ${height} L 0 ${height} Z`;
        }

        waveStroke.setAttribute("d", strokeD);
        waveArea.setAttribute("d", areaD);

        // -------------------------------------------------------------
        // DYNAMIC NEON FUTURE FORECAST VECTOR PATH
        // -------------------------------------------------------------
        let waveProj = document.getElementById("wave-projection");
        if (!waveProj) {
            waveProj = document.createElementNS("http://www.w3.org/2000/svg", "path");
            waveProj.setAttribute("id", "wave-projection");
            waveProj.setAttribute("class", "wave-path-projection");
            waveSvg.appendChild(waveProj);
        }

        if (coords.length > 0) {
            const lastCoord = coords[coords.length - 1];
            
            // Calculate slope (trend line trajectory) based on balance history
            const slope = (balanceHistory[balanceHistory.length - 1] - balanceHistory[0]) / (balanceHistory.length - 1);
            
            // Project 3 increments/steps into the future
            const projectedBalance = balanceHistory[balanceHistory.length - 1] + slope * 3;
            const normalizedProjY = range === 0 ? 0.5 : (projectedBalance - minVal) / range;
            const projY = Math.max(Math.min(height - 15 - (normalizedProjY * (height - 30)), height - 5), 5); // Clamped

            // Draw straight dashed projection line extending from the chart's current end point
            const projD = `M ${lastCoord.x} ${lastCoord.y} L ${width - 5} ${projY}`;
            waveProj.setAttribute("d", projD);
        }
    };

    window.addEventListener("resize", drawChart);

    // -------------------------------------------------------------
    // REAL-TIME TERMINAL FILTERS SYSTEM
    // -------------------------------------------------------------
    if (terminalFilter) {
        terminalFilter.addEventListener("input", (e) => {
            const query = e.target.value.toLowerCase().trim();
            const logRows = terminalLogs.querySelectorAll(".log-row");
            
            logRows.forEach(row => {
                const desc = row.querySelector(".log-desc").textContent.toLowerCase();
                const cat = row.querySelector(".log-category").textContent.toLowerCase();
                
                if (desc.includes(query) || cat.includes(query)) {
                    row.style.display = "";
                } else {
                    row.style.display = "none";
                }
            });
        });
    }

    // -------------------------------------------------------------
    // TRANSACTION INJECTOR LOGIC
    // -------------------------------------------------------------
    const injectTransaction = (desc, value, type, cat, isInitial = false) => {
        const id = Math.random().toString(36).substring(2, 9);
        const tx = { id, desc, value, type, cat, date: new Date().toISOString() };
        
        if (!isInitial) {
            state.transactions.push(tx);
            saveState();
            updateFinancialMetrics();
            drawChart();
        }

        renderTransactionLogRow(tx);
        
        // Reset query filter on custom injection
        if (terminalFilter) terminalFilter.value = "";
    };

    const renderTransactionLogRow = (tx) => {
        if (!terminalLogs) return;

        const now = new Date(tx.date);
        const timeStr = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}:${now.getSeconds().toString().padStart(2, "0")}`;

        const logRow = document.createElement("div");
        logRow.className = "log-row";
        logRow.setAttribute("data-id", tx.id);

        logRow.innerHTML = `
            <span class="log-timestamp">${timeStr}</span>
            <span class="log-badge ${tx.type}">${tx.type}</span>
            <span class="log-desc">${tx.desc}</span>
            <span class="log-category">${tx.cat}</span>
            <span class="log-value ${tx.type}">${tx.type === "receita" ? "+" : "-"} ${formatCurrency(tx.value)}</span>
            <button class="delete-log-btn" aria-label="Deletar transação">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
            </button>
        `;

        logRow.querySelector(".delete-log-btn").addEventListener("click", () => {
            removeTransaction(tx.id);
        });

        terminalLogs.appendChild(logRow);

        const allRows = terminalLogs.querySelectorAll(".log-row");
        if (allRows.length > 40) {
            allRows[0].remove();
        }

        terminalLogs.scrollTop = terminalLogs.scrollHeight;
    };

    const removeTransaction = (id) => {
        const txIndex = state.transactions.findIndex(t => t.id === id);
        if (txIndex === -1) return;
        
        state.transactions.splice(txIndex, 1);
        saveState();
        updateFinancialMetrics();
        drawChart();

        const row = terminalLogs.querySelector(`.log-row[data-id="${id}"]`);
        if (row) {
            row.style.transform = "translateX(20px)";
            row.style.opacity = "0";
            setTimeout(() => row.remove(), 250);
        }
    };

    // Load logs upon entry
    const loadTransactionsLogs = () => {
        if (!terminalLogs) return;
        
        // Clear old rows except the default welcome block
        const welcome = terminalLogs.querySelector(".welcome-log");
        terminalLogs.innerHTML = "";
        if (welcome) terminalLogs.appendChild(welcome);

        state.transactions.slice(-20).forEach(tx => {
            renderTransactionLogRow(tx);
        });
    };

    // -------------------------------------------------------------
    // POUPANÇA & METAS (GOALS CONTROLLER WITH NEON ALERTS)
    // -------------------------------------------------------------
    const renderGoals = () => {
        if (!goalsContainer) return;
        goalsContainer.innerHTML = "";

        let totalSaved = 0;
        state.goals.forEach(goal => {
            totalSaved += goal.saved;
            const percent = Math.min(Math.round((goal.saved / goal.target) * 100), 100);
            const isPinned = goal.id === state.pinnedGoalId;
            const suggest = calculateMonthlySuggestion(goal);
            const deadlineFormatted = formatDeadline(goal.deadline);

            const card = document.createElement("div");
            card.className = "goal-grid-card";
            
            // Apply infinite neon pulsing borders if goal is fully achieved
            if (percent >= 100) {
                card.classList.add("goal-completed-glow");
            }

            card.innerHTML = `
                <div class="goal-card-header">
                    <div class="goal-card-title-area">
                        <span class="goal-card-title">${goal.name}</span>
                        <span class="goal-card-tag">${percent >= 100 ? "🏆 CONCLUÍDO" : goal.cat}</span>
                    </div>
                    <div style="display: flex; gap: 0.35rem; align-items: center;">
                        <button class="delete-log-btn pin-goal-btn" data-id="${goal.id}" aria-label="Fixar no painel" style="color: ${isPinned ? 'var(--accent)' : 'var(--text-muted)'}; opacity: ${isPinned ? 1 : 0.35};" title="${isPinned ? 'Meta em Destaque' : 'Fixar Meta no Painel'}">
                            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="currentColor" viewBox="0 0 16 16">
                                <path d="M4.146.146A.5.5 0 0 1 4.5 0h7a.5.5 0 0 1 .5.5c0 .68-.342 1.309-.87 1.699L9.5 3.75v3.476l2.12 2.12a.5.5 0 0 1 .146.354v2.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5v-2.5a.5.5 0 0 1 .146-.354l2.12-2.12V3.75L3.87 2.199A1.75 1.75 0 0 1 3 1.07V.5a.5.5 0 0 1 .146-.354z"/>
                            </svg>
                        </button>
                        <button class="delete-log-btn edit-goal-btn" data-id="${goal.id}" aria-label="Editar meta" title="Editar Objetivo">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                            </svg>
                        </button>
                        <button class="delete-log-btn delete-goal-btn" data-id="${goal.id}" aria-label="Deletar meta" title="Excluir Objetivo">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </button>
                    </div>
                </div>
                <div class="goal-card-value-display">
                    <span>${formatCurrency(goal.saved)} / ${formatCurrency(goal.target)}</span>
                    <span class="goal-card-percentage" style="color: ${percent >= 100 ? 'var(--status-income)' : 'var(--accent)'};">${percent}%</span>
                </div>
                <div class="goal-card-bar-container">
                    <div class="goal-card-bar-fill" id="bar-fill-${goal.id}" style="width: ${percent}%;"></div>
                </div>
                <div class="goal-card-remaining" style="display: flex; flex-direction: column; gap: 0.15rem;">
                    <span>${percent >= 100 ? "Objetivo conquistado com sucesso!" : `Faltam ${formatCurrency(Math.max(goal.target - goal.saved, 0))}`}</span>
                    <span style="font-size: 0.72rem; color: var(--text-secondary);">${deadlineFormatted !== "Sem prazo" ? `Prazo: ${deadlineFormatted}` : "Sem prazo definido"} ${suggest ? `&bull; <span style="color: var(--accent); font-weight: 600;">${suggest.replace("Aporte sugerido: ", "")}</span>` : ""}</span>
                </div>
                <div class="goal-card-actions">
                    <input type="number" class="goal-card-input terminal-font" placeholder="Valor" min="1" id="input-val-${goal.id}">
                    <button class="goal-action-btn-trigger deposit" data-id="${goal.id}">
                        <span>+ Depositar</span>
                    </button>
                    <button class="goal-action-btn-trigger withdraw" data-id="${goal.id}">
                        <span>- Resgatar</span>
                    </button>
                </div>
            `;

            // Adjust bar colors dynamically inside Goals view too!
            const fillBar = card.querySelector(`#bar-fill-${goal.id}`);
            if (fillBar) {
                if (percent >= 100) {
                    fillBar.style.background = "linear-gradient(90deg, var(--status-income), #34d399)";
                } else if (goal.priority === "Alta") {
                    fillBar.style.background = "linear-gradient(90deg, var(--accent), var(--status-goal))";
                } else if (goal.priority === "Média") {
                    fillBar.style.background = "linear-gradient(90deg, #eab308, #fbbf24)";
                } else {
                    fillBar.style.background = "linear-gradient(90deg, #a855f7, #c084fc)";
                }
            }

            // Goal operations wireup
            card.querySelector(".delete-goal-btn").addEventListener("click", () => {
                deleteGoal(goal.id);
            });

            card.querySelector(".edit-goal-btn").addEventListener("click", () => {
                enterGoalEditMode(card, goal);
            });

            card.querySelector(".pin-goal-btn").addEventListener("click", () => {
                state.pinnedGoalId = goal.id;
                saveState();
                renderGoals();
            });

            card.querySelector(".deposit").addEventListener("click", () => {
                const valInput = document.getElementById(`input-val-${goal.id}`);
                const value = parseFloat(valInput.value);
                if (!isNaN(value) && value > 0) {
                    modifyGoalFunds(goal.id, value, "deposit");
                }
            });

            card.querySelector(".withdraw").addEventListener("click", () => {
                const valInput = document.getElementById(`input-val-${goal.id}`);
                const value = parseFloat(valInput.value);
                if (!isNaN(value) && value > 0) {
                    modifyGoalFunds(goal.id, value, "withdraw");
                }
            });

            goalsContainer.appendChild(card);
        });

        statsTotalSaved.textContent = formatCurrency(totalSaved);
        statsActiveGoals.textContent = state.goals.length;
        updateFinancialMetrics();
    };

    const enterGoalEditMode = (card, goal) => {
        card.innerHTML = `
            <div class="builder-form-grid" style="gap: 0.65rem; width: 100%;">
                <div class="builder-header" style="margin-bottom: 0.25rem;">
                    <h3 style="font-size: 0.95rem; font-weight: 700; color: var(--accent);">Editar Objetivo</h3>
                </div>
                <div class="builder-row">
                    <label class="builder-label" style="font-size: 0.72rem;">NOME</label>
                    <input type="text" class="builder-input terminal-font" id="edit-goal-name-${goal.id}" value="${goal.name}" style="padding: 0.45rem; font-size: 0.8rem;">
                </div>
                <div class="builder-row">
                    <label class="builder-label" style="font-size: 0.72rem;">VALOR ALVO (R$)</label>
                    <input type="number" class="builder-input terminal-font" id="edit-goal-target-${goal.id}" value="${goal.target}" style="padding: 0.45rem; font-size: 0.8rem;">
                </div>
                <div class="builder-row">
                    <label class="builder-label" style="font-size: 0.72rem;">CATEGORIA</label>
                    <select class="builder-select terminal-font" id="edit-goal-cat-${goal.id}" style="padding: 0.45rem; font-size: 0.8rem;">
                        <option value="Trabalho" ${goal.cat === "Trabalho" ? "selected" : ""}>Trabalho</option>
                        <option value="Lazer" ${goal.cat === "Lazer" ? "selected" : ""}>Lazer</option>
                        <option value="Estudos" ${goal.cat === "Estudos" ? "selected" : ""}>Estudos</option>
                        <option value="Investimentos" ${goal.cat === "Investimentos" ? "selected" : ""}>Investimentos</option>
                        <option value="Reserva" ${goal.cat === "Reserva" ? "selected" : ""}>Reserva de Emergência</option>
                    </select>
                </div>
                <div class="builder-row">
                    <label class="builder-label" style="font-size: 0.72rem;">PRAZO DE CONCLUSÃO</label>
                    <input type="month" class="builder-input terminal-font" id="edit-goal-deadline-${goal.id}" value="${goal.deadline || ''}" style="padding: 0.45rem; font-size: 0.8rem; color-scheme: dark;">
                </div>
                <div class="builder-row">
                    <label class="builder-label" style="font-size: 0.72rem;">PRIORIDADE</label>
                    <select class="builder-select terminal-font" id="edit-goal-priority-${goal.id}" style="padding: 0.45rem; font-size: 0.8rem;">
                        <option value="Alta" ${goal.priority === "Alta" ? "selected" : ""}>Alta Prioridade</option>
                        <option value="Média" ${goal.priority === "Média" ? "selected" : ""}>Média Prioridade</option>
                        <option value="Baixa" ${goal.priority === "Baixa" ? "selected" : ""}>Baixa Prioridade</option>
                    </select>
                </div>
                <div style="display: flex; gap: 0.5rem; margin-top: 0.5rem;">
                    <button class="goal-action-btn-trigger deposit save-edit-btn" style="padding: 0.5rem;">
                        <span>Salvar</span>
                    </button>
                    <button class="goal-action-btn-trigger withdraw cancel-edit-btn" style="padding: 0.5rem;">
                        <span>Cancelar</span>
                    </button>
                </div>
            </div>
        `;

        card.querySelector(".save-edit-btn").addEventListener("click", () => {
            const newName = document.getElementById(`edit-goal-name-${goal.id}`).value.trim();
            const newTarget = parseFloat(document.getElementById(`edit-goal-target-${goal.id}`).value);
            const newCat = document.getElementById(`edit-goal-cat-${goal.id}`).value;
            const newDeadline = document.getElementById(`edit-goal-deadline-${goal.id}`).value;
            const newPriority = document.getElementById(`edit-goal-priority-${goal.id}`).value;

            if (newName === "" || isNaN(newTarget) || newTarget <= 0) {
                alert("Preencha os campos de nome e valor alvo corretamente!");
                return;
            }

            goal.name = newName;
            goal.target = newTarget;
            goal.cat = newCat;
            goal.deadline = newDeadline;
            goal.priority = newPriority;

            saveState();
            renderGoals();
        });

        card.querySelector(".cancel-edit-btn").addEventListener("click", () => {
            renderGoals();
        });
    };

    const modifyGoalFunds = (id, amount, action) => {
        const goal = state.goals.find(g => g.id === id);
        if (!goal) return;

        if (action === "deposit") {
            const currentTotalBalance = (state.initialIncome + state.transactions.reduce((acc, t) => acc + (t.type === "receita" ? t.value : -t.value), 0)) - state.initialExpense;
            if (currentTotalBalance < amount) {
                alert("Saldo geral insuficiente para transferência!");
                return;
            }
            goal.saved += amount;
            injectTransaction(`Alocação Meta: ${goal.name}`, amount, "despesa", "Investimentos");
        } else {
            if (goal.saved < amount) {
                alert("Saldo alocado insuficiente para resgate!");
                return;
            }
            goal.saved -= amount;
            injectTransaction(`Resgate Meta: ${goal.name}`, amount, "receita", "Investimentos");
        }

        saveState();
        renderGoals();
    };

    const deleteGoal = (id) => {
        if (!confirm("Deseja realmente excluir este objetivo?")) return;
        
        // If we are deleting the currently featured pinned goal, clear the pin thumbtack
        if (state.pinnedGoalId === id) {
            state.pinnedGoalId = "";
        }
        
        state.goals = state.goals.filter(g => g.id !== id);
        saveState();
        renderGoals();
    };

    btnCreateGoal.addEventListener("click", () => {
        const name = goalNameInput.value.trim();
        const target = parseFloat(goalTargetInput.value);
        const cat = goalCategorySelect.value;
        const deadline = document.getElementById("goal-deadline").value;
        const priority = document.getElementById("goal-priority").value;

        if (name === "" || isNaN(target) || target <= 0) {
            alert("Preencha os campos de nome e valor da meta corretamente!");
            return;
        }

        const id = "goal-" + Math.random().toString(36).substring(2, 9);
        state.goals.push({ id, name, target, saved: 0, cat, deadline, priority });
        
        // If there was no active pinned goal, pin this newly created one!
        if (!state.pinnedGoalId) {
            state.pinnedGoalId = id;
        }
        
        saveState();

        goalNameInput.value = "";
        goalTargetInput.value = "";
        document.getElementById("goal-deadline").value = "";
        document.getElementById("goal-priority").value = "Média";
        
        renderGoals();
    });

    // -------------------------------------------------------------
    // RELATÓRIOS ANUAIS (DYNAMIC COMPILER & SVG DONUT ALLOCATION CHART)
    // -------------------------------------------------------------
    const renderReports = () => {
        if (!reportMonthsBody || !categoryBreakdownContainer) return;
        
        let totalIncome = state.initialIncome;
        let totalExpense = state.initialExpense;

        // Group transactions by month
        const monthsData = Array.from({ length: 12 }, (_, i) => ({
            name: new Date(2026, i, 1).toLocaleString("pt-BR", { month: "long" }),
            income: 0,
            expense: 0
        }));

        monthsData[0].income = state.initialIncome;
        monthsData[0].expense = state.initialExpense;

        const categoryStats = {};

        state.transactions.forEach(tx => {
            const date = new Date(tx.date);
            const monthIdx = date.getMonth();
            
            if (tx.type === "receita") {
                monthsData[monthIdx].income += tx.value;
                totalIncome += tx.value;
            } else {
                monthsData[monthIdx].expense += tx.value;
                totalExpense += tx.value;
            }

            // Category compiler
            if (!categoryStats[tx.cat]) {
                categoryStats[tx.cat] = { income: 0, expense: 0 };
            }
            if (tx.type === "receita") {
                categoryStats[tx.cat].income += tx.value;
            } else {
                categoryStats[tx.cat].expense += tx.value;
            }
        });

        // 1. Annual Net Profit Summary
        const netProfit = totalIncome - totalExpense;
        reportNetBalance.textContent = formatCurrency(netProfit);
        if (netProfit >= 0) {
            reportHealthBadge.className = "stat-trend optimal";
            reportHealthBadge.textContent = "Superávit";
        } else {
            reportHealthBadge.className = "stat-trend warning";
            reportHealthBadge.textContent = "Déficit";
        }

        // 2. Monthly Averages Telemetry Card
        // Calculate average based on populated months (months that have income or expense > 0)
        const populatedMonths = monthsData.filter(m => m.income > 0 || m.expense > 0).length || 1;
        const avgInc = totalIncome / populatedMonths;
        const avgExp = totalExpense / populatedMonths;
        
        reportAvgIncome.textContent = `Entradas: ${formatCurrency(avgInc)}`;
        reportAvgExpense.textContent = `Saídas: ${formatCurrency(avgExp)}`;

        // 3. Runway Telemetry Card
        const currentBalance = totalIncome - totalExpense;
        if (avgExp > 0) {
            const runway = currentBalance / avgExp;
            
            if (runway >= 12) {
                reportRunwayVal.textContent = `${runway.toFixed(1)} Meses`;
                reportRunwayVal.style.color = "var(--status-income)";
                reportRunwayStatus.textContent = "Excelente";
                reportRunwayStatus.className = "stat-trend optimal";
            } else if (runway >= 6) {
                reportRunwayVal.textContent = `${runway.toFixed(1)} Meses`;
                reportRunwayVal.style.color = "var(--status-goal)";
                reportRunwayStatus.textContent = "Saudável";
                reportRunwayStatus.className = "stat-trend goal-highlight";
            } else if (runway >= 3) {
                reportRunwayVal.textContent = `${runway.toFixed(1)} Meses`;
                reportRunwayVal.style.color = "var(--accent)";
                reportRunwayStatus.textContent = "Alerta";
                reportRunwayStatus.className = "stat-trend warning";
            } else {
                reportRunwayVal.textContent = `${runway.toFixed(1)} Meses`;
                reportRunwayVal.style.color = "var(--status-expense)";
                reportRunwayStatus.textContent = "Crítico";
                reportRunwayStatus.className = "stat-trend warning";
            }
        } else {
            reportRunwayVal.textContent = "Infinite";
            reportRunwayVal.style.color = "var(--status-income)";
            reportRunwayStatus.textContent = "Excelente";
            reportRunwayStatus.className = "stat-trend optimal";
        }

        // 4. Months Table Rows
        reportMonthsBody.innerHTML = "";
        monthsData.forEach((month) => {
            const diff = month.income - month.expense;
            const isPositive = diff >= 0;
            const statusLabel = isPositive ? "Lucro" : "Déficit";
            const statusClass = isPositive ? "lucro" : "prejuizo";

            const row = document.createElement("tr");
            row.innerHTML = `
                <td style="font-weight: 600; text-transform: capitalize;">${month.name}</td>
                <td style="color: var(--status-income); font-weight: 500;">${formatCurrency(month.income)}</td>
                <td style="color: var(--status-expense); font-weight: 500;">${formatCurrency(month.expense)}</td>
                <td style="font-weight: 700; color: ${isPositive ? 'var(--status-income)' : 'var(--status-expense)'}">${formatCurrency(diff)}</td>
                <td>
                    <span class="month-status-pill ${statusClass}">${statusLabel}</span>
                </td>
            `;
            reportMonthsBody.appendChild(row);
        });

        // 5. Categories list compiling
        categoryBreakdownContainer.innerHTML = "";
        const totalExpensesCategories = Object.values(categoryStats).reduce((acc, c) => acc + c.expense, 0);
        const donutChartData = [];

        Object.keys(categoryStats).forEach((catName, idx) => {
            const stats = categoryStats[catName];
            if (stats.expense === 0) return;
            
            const percent = totalExpensesCategories > 0 ? (stats.expense / totalExpensesCategories) * 100 : 0;
            
            donutChartData.push({ name: catName, value: stats.expense });

            const limit = state.budgets ? (state.budgets[catName] || 0) : 0;
            const isExceeded = limit > 0 && stats.expense > limit;

            const row = document.createElement("div");
            row.className = "category-breakdown-row";
            row.innerHTML = `
                <div class="category-breakdown-meta" style="align-items: flex-start;">
                    <div style="display: flex; flex-direction: column;">
                        <span style="font-weight: 700; font-size: 0.88rem;">${catName}</span>
                        <div class="budget-edit-wrapper">
                            <span style="font-size: 0.7rem; color: var(--text-secondary); opacity: 0.85;">Limite:</span>
                            <input type="number" class="budget-input-inline terminal-font" data-cat="${catName}" value="${limit || ''}" placeholder="Sem limite" style="margin-left: 0.15rem;">
                            <button class="budget-save-btn" data-cat="${catName}" title="Salvar Teto">
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                            </button>
                        </div>
                    </div>
                    <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem;">
                        <span style="font-weight: 700; font-size: 0.85rem;">${formatCurrency(stats.expense)} (${percent.toFixed(1)}%)</span>
                        ${isExceeded ? `<span class="budget-alert-pill">⚠️ Estourado</span>` : (limit > 0 ? `<span style="font-size: 0.65rem; color: var(--status-income); font-weight: 700;">✓ Dentro do teto</span>` : '')}
                    </div>
                </div>
                <div class="category-breakdown-bar-bg" style="margin-top: 0.25rem;">
                    <div class="category-breakdown-bar-fill ${isExceeded ? 'budget-exceeded-bar' : ''}" style="width: ${percent}%; background: ${isExceeded ? 'var(--status-expense)' : 'var(--status-expense)'};"></div>
                </div>
            `;
            categoryBreakdownContainer.appendChild(row);
        });

        // Wire up budget teto inline save triggers
        categoryBreakdownContainer.querySelectorAll(".budget-save-btn").forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                const catName = btn.getAttribute("data-cat");
                const input = categoryBreakdownContainer.querySelector(`.budget-input-inline[data-cat="${catName}"]`);
                const val = parseFloat(input.value);
                
                if (!state.budgets) state.budgets = {};
                state.budgets[catName] = (!isNaN(val) && val > 0) ? val : 0;
                saveState();
                renderReports();
                
                // Log budget change as info block in ledger console
                injectTransaction(`Orçamento Atualizado: ${catName}`, state.budgets[catName], "receita", catName);
            });
        });

        if (categoryBreakdownContainer.innerHTML === "") {
            categoryBreakdownContainer.innerHTML = `<div style="font-size: 0.85rem; color: var(--text-muted); text-align: center; padding: 1.5rem;">Nenhuma despesa para análise.</div>`;
        }

        // 6. Draw dynamic SVG Donut Chart
        drawDonutChart(donutChartData);
    };

    // -------------------------------------------------------------
    // INTERACTIVE SVG DONUT CHART ALGORITHM
    // -------------------------------------------------------------
    const drawDonutChart = (categoryData) => {
        const svg = document.getElementById("donut-svg");
        if (!svg) return;
        
        svg.innerHTML = ""; // Clear SVG
        
        const total = categoryData.reduce((acc, c) => acc + c.value, 0);
        
        if (total === 0) {
            // Draw empty ring/circle
            svg.innerHTML = `<circle cx="100" cy="100" r="70" stroke="rgba(255,255,255,0.05)" stroke-width="18" fill="none" />`;
            document.getElementById("donut-center-pct").textContent = "R$ 0";
            document.getElementById("donut-center-pct").style.color = "var(--text-muted)";
            document.getElementById("donut-center-label").textContent = "Sem despesas";
            return;
        }

        const r = 70;
        const cx = 100;
        const cy = 100;
        const C = 2 * Math.PI * r; // Circumference ~439.82
        
        let currentOffset = 0;
        
        const colors = [
            "var(--status-expense)",  // Servidores (Vermelho)
            "var(--accent)",          // SaaS (Verde/Emerald)
            "var(--status-goal)",     // Lazer (Ciano)
            "var(--status-income)",   // Freelance (Esmeralda)
            "rgba(168, 85, 247, 1)",  // Purple
            "rgba(234, 179, 8, 1)"    // Gold
        ];

        categoryData.forEach((cat, idx) => {
            const percent = cat.value / total;
            const dashArray = C;
            const dashOffset = C * (1 - percent);
            const rotation = (currentOffset / total) * 360;

            const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
            circle.setAttribute("cx", cx);
            circle.setAttribute("cy", cy);
            circle.setAttribute("r", r);
            
            const segmentColor = colors[idx % colors.length];
            circle.setAttribute("stroke", segmentColor);
            circle.setAttribute("stroke-width", "18");
            circle.setAttribute("fill", "none");
            circle.setAttribute("stroke-dasharray", dashArray);
            circle.setAttribute("stroke-dashoffset", dashOffset);
            circle.setAttribute("class", "donut-segment");
            
            // Inline rotation so they stack sequentially
            circle.setAttribute("style", `transform: rotate(${rotation}deg); transform-origin: center;`);
            
            // Hover events to reveal category telemetry in the middle of the ring
            circle.addEventListener("mouseenter", () => {
                const centerVal = document.getElementById("donut-center-pct");
                const centerLabel = document.getElementById("donut-center-label");
                
                centerVal.textContent = `${(percent * 100).toFixed(1)}%`;
                centerVal.style.color = segmentColor;
                centerLabel.textContent = cat.name.toUpperCase();
            });

            circle.addEventListener("mouseleave", () => {
                const centerVal = document.getElementById("donut-center-pct");
                const centerLabel = document.getElementById("donut-center-label");
                
                centerVal.textContent = formatCurrency(total).replace(",00", "");
                centerVal.style.color = "var(--text-primary)";
                centerLabel.textContent = "GASTO TOTAL";
            });

            svg.appendChild(circle);
            currentOffset += cat.value;
        });

        // Set default values inside center info
        const centerVal = document.getElementById("donut-center-pct");
        centerVal.textContent = formatCurrency(total).replace(",00", "");
        centerVal.style.color = "var(--text-primary)";
        document.getElementById("donut-center-label").textContent = "GASTO TOTAL";
    };

    // Export cumulative simulation CSV log
    btnExportCsv.addEventListener("click", () => {
        let csvContent = "data:text/csv;charset=utf-8,";
        csvContent += "ID,Data,Descricao,Valor,Tipo,Categoria\n";
        
        state.transactions.forEach(tx => {
            const cleanDesc = tx.desc.replace(/,/g, " ");
            csvContent += `${tx.id},${tx.date},${cleanDesc},${tx.value},${tx.type},${tx.cat}\n`;
        });

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `apexfinance_ledger_export_${new Date().toISOString().slice(0,10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });

    // -------------------------------------------------------------
    // ECOSYSTEM CONFIGURATIONS & CRITICAL CONTROLLERS
    // -------------------------------------------------------------
    const loadConfigForm = () => {
        configBaseIncome.value = state.initialIncome;
        configBaseExpense.value = state.initialExpense;
        configSimInterval.value = state.simInterval || 5000;
    };

    btnSaveConfig.addEventListener("click", () => {
        const baseInc = parseFloat(configBaseIncome.value);
        const baseExp = parseFloat(configBaseExpense.value);
        const simInt = parseInt(configSimInterval.value);

        if (isNaN(baseInc) || baseInc < 0 || isNaN(baseExp) || baseExp < 0) {
            alert("Insira valores de saldos base válidos!");
            return;
        }

        if (isNaN(simInt) || simInt < 1000) {
            alert("O intervalo mínimo de simulação é de 1000ms!");
            return;
        }

        state.initialIncome = baseInc;
        state.initialExpense = baseExp;
        state.simInterval = simInt;
        saveState();

        alert("Parâmetros do ecossistema salvos e consolidados com sucesso!");
        updateFinancialMetrics();
        drawChart();
    });

    btnResetFactory.addEventListener("click", () => {
        if (!confirm(`⚠️ ATENÇÃO: Deseja realmente reiniciar TODOS os dados da carteira '${currentPortfolio}'? Esta ação não pode ser desfeita!`)) {
            return;
        }

        localStorage.removeItem("apex_state_" + currentPortfolio);
        state = currentPortfolio === "Empresa" ? JSON.parse(JSON.stringify(DEFAULT_EMPRESA_STATE)) : JSON.parse(JSON.stringify(DEFAULT_PESSOAL_STATE));
        saveState();

        alert(`Base de dados da carteira '${currentPortfolio}' limpa com sucesso!`);
        window.location.reload();
    });

    // -------------------------------------------------------------
    // ADVANCED 6-MONTH HISTORICAL TRANSACTION SIMULATOR
    // -------------------------------------------------------------
    if (btnInjectHistory) {
        btnInjectHistory.addEventListener("click", () => {
            if (!confirm("Deseja injetar 6 meses de histórico no ledger? Isto povoará todos os relatórios imediatamente.")) {
                return;
            }

            const HISTORICAL_DEMO_DATA = [
                // January 2026
                { desc: "Assinatura Stripe SaaS Inflow", value: 3800, type: "receita", cat: "SaaS", date: "2026-01-05T10:00:00.000Z" },
                { desc: "Infraestrutura Kubernetes AWS", value: 1200, type: "despesa", cat: "Servidores", date: "2026-01-10T12:00:00.000Z" },
                { desc: "Job Setup API Node Freelance", value: 2500, type: "receita", cat: "Freelance", date: "2026-01-15T15:00:00.000Z" },
                { desc: "Assinatura Copilot AI", value: 110, type: "despesa", cat: "SaaS", date: "2026-01-20T10:00:00.000Z" },
                { desc: "Jantar de Networking Clientes", value: 240, type: "despesa", cat: "Lazer", date: "2026-01-25T20:00:00.000Z" },
                
                // February 2026
                { desc: "Assinatura Stripe SaaS Inflow", value: 4100, type: "receita", cat: "SaaS", date: "2026-02-05T10:00:00.000Z" },
                { desc: "Aluguel Coworking Dev Space", value: 800, type: "despesa", cat: "Servidores", date: "2026-02-08T09:00:00.000Z" },
                { desc: "Infraestrutura Kubernetes AWS", value: 1350, type: "despesa", cat: "Servidores", date: "2026-02-10T12:00:00.000Z" },
                { desc: "Consultoria Arquitetura Serverless", value: 4500, type: "receita", cat: "Freelance", date: "2026-02-15T14:00:00.000Z" },
                { desc: "Almoço Comercial Clientes", value: 180, type: "despesa", cat: "Alimentação", date: "2026-02-22T13:00:00.000Z" },
                
                // March 2026
                { desc: "Assinatura Stripe SaaS Inflow", value: 5200, type: "receita", cat: "SaaS", date: "2026-03-05T10:00:00.000Z" },
                { desc: "Infraestrutura Kubernetes AWS", value: 1100, type: "despesa", cat: "Servidores", date: "2026-03-10T12:00:00.000Z" },
                { desc: "Upgrade Limites MongoDB Atlas", value: 300, type: "despesa", cat: "Servidores", date: "2026-03-12T11:00:00.000Z" },
                { desc: "Mentoria FullStack Bootcamp", value: 1800, type: "receita", cat: "Freelance", date: "2026-03-20T16:00:00.000Z" },
                { desc: "Curso de Especialização IA", value: 650, type: "despesa", cat: "Investimentos", date: "2026-03-28T10:00:00.000Z" },
                
                // April 2026
                { desc: "Assinatura Stripe SaaS Inflow", value: 6800, type: "receita", cat: "SaaS", date: "2026-04-05T10:00:00.000Z" },
                { desc: "Infraestrutura Kubernetes AWS", value: 1450, type: "despesa", cat: "Servidores", date: "2026-04-10T12:00:00.000Z" },
                { desc: "Assinatura Copilot AI & Vercel", value: 220, type: "despesa", cat: "SaaS", date: "2026-04-15T09:00:00.000Z" },
                { desc: "Desenvolvimento Landing Page Next.js", value: 3200, type: "receita", cat: "Freelance", date: "2026-04-18T14:00:00.000Z" },
                { desc: "Lanche Reunião Squad", value: 120, type: "despesa", cat: "Alimentação", date: "2026-04-25T17:00:00.000Z" },
                
                // May 2026
                { desc: "Assinatura Stripe SaaS Inflow", value: 7500, type: "receita", cat: "SaaS", date: "2026-05-05T10:00:00.000Z" },
                { desc: "Infraestrutura Kubernetes AWS", value: 1800, type: "despesa", cat: "Servidores", date: "2026-05-10T12:00:00.000Z" },
                { desc: "Job Integração Gateways Pagamento", value: 5000, type: "receita", cat: "Freelance", date: "2026-05-14T15:00:00.000Z" },
                { desc: "Campanha Tráfego Pago SaaS", value: 1500, type: "despesa", cat: "Investimentos", date: "2026-05-20T11:00:00.000Z" },
                { desc: "Assinatura Figma Design Pro", value: 180, type: "despesa", cat: "SaaS", date: "2026-05-28T09:00:00.000Z" },
                
                // June 2026 (Current Month)
                { desc: "Assinatura Stripe SaaS Inflow", value: 8900, type: "receita", cat: "SaaS", date: "2026-06-01T10:00:00.000Z" },
                { desc: "Infraestrutura Kubernetes AWS", value: 1650, type: "despesa", cat: "Servidores", date: "2026-06-02T12:00:00.000Z" },
                { desc: "Licença Plugin Webflow CMS", value: 90, type: "despesa", cat: "SaaS", date: "2026-06-02T09:00:00.000Z" }
            ];

            // Injetar histórico no estado
            state.transactions = HISTORICAL_DEMO_DATA;
            state.initialIncome = 15000; // Calibrate initial income slightly
            state.initialExpense = 4500; // Calibrate initial expense slightly
            saveState();

            alert("6 meses de histórico simulados de faturamento operacional carregados! Redirecionando...");
            window.location.reload();
        });
    }

    // -------------------------------------------------------------
    // INITIALIZATION & EVENT WIREUPS
    // -------------------------------------------------------------
    // Active simulation switch toggle
    btnToggleSim.addEventListener("click", () => {
        state.autoSimActive = !state.autoSimActive;
        saveState();
        
        btnToggleSim.classList.toggle("active", state.autoSimActive);
        const span = btnToggleSim.querySelector("span");
        if (span) {
            span.textContent = `Fluxo Ativo: ${state.autoSimActive ? "ON" : "OFF"}`;
        }

        if (state.autoSimActive) {
            runAutoSimulation();
        } else {
            if (simTimeoutId) clearTimeout(simTimeoutId);
        }
    });

    let simTimeoutId = null;
    const runAutoSimulation = () => {
        if (!state.autoSimActive) return;

        const isIncome = Math.random() > 0.45;
        
        if (isIncome) {
            const incomeMocks = [
                { desc: "Assinatura Mensal SaaS Premium", value: 120, cat: "SaaS" },
                { desc: "Royalties Venda API Gateway", value: 350, cat: "Freelance" },
                { desc: "Assinatura Planos Micro-SaaS", value: 85, cat: "SaaS" },
                { desc: "Setup Integração Stripe", value: 750, cat: "Freelance" }
            ];
            const mock = incomeMocks[Math.floor(Math.random() * incomeMocks.length)];
            injectTransaction(mock.desc, mock.value, "receita", mock.cat);
        } else {
            const expenseMocks = [
                { desc: "API OpenAI Token Usage", value: 95, cat: "SaaS" },
                { desc: "Estacionamento Almoço Clientes", value: 45, cat: "Lazer" },
                { desc: "Armazenamento Cloud S3", value: 80, cat: "Servidores" },
                { desc: "Lanche Reunião Time", value: 140, cat: "Alimentação" }
            ];
            const mock = expenseMocks[Math.floor(Math.random() * expenseMocks.length)];
            injectTransaction(mock.desc, mock.value, "despesa", mock.cat);
        }

        const baseInterval = state.simInterval || 5000;
        const nextTime = Math.random() * (baseInterval * 1.5 - baseInterval * 0.75) + baseInterval * 0.75;
        simTimeoutId = setTimeout(runAutoSimulation, nextTime);
    };

    // Injections manually
    btnInjectIncome.addEventListener("click", () => {
        const jobs = [
            "Consultoria Enterprise Premium",
            "Desenvolvimento Webhook Stripe",
            "Manutenção API Gateway",
            "Setup Infraestrutura Cloud"
        ];
        const randomJob = jobs[Math.floor(Math.random() * jobs.length)];
        const randomVal = Math.floor(Math.random() * (4800 - 2500)) + 2500;
        
        injectTransaction(randomJob, randomVal, "receita", "Freelance");
    });

    btnInjectExpense.addEventListener("click", () => {
        const alerts = [
            "Erro de Escalonamento AWS",
            "Renovação Anual Domínio",
            "Falha Banco de Dados Postgres",
            "Upgrade Limites API AI"
        ];
        const randomAlert = alerts[Math.floor(Math.random() * alerts.length)];
        const randomVal = Math.floor(Math.random() * (1600 - 800)) + 800;

        injectTransaction(randomAlert, randomVal, "despesa", "Servidores");
    });

    // Theme dots loader
    themeDots.forEach(dot => {
        const color = dot.getAttribute("data-color");
        if (color === state.accentColor) {
            themeDots.forEach(d => d.classList.remove("active"));
            dot.classList.add("active");
            document.body.setAttribute("data-accent", color);
        }

        dot.addEventListener("click", () => {
            themeDots.forEach(d => d.classList.remove("active"));
            dot.classList.add("active");

            const color = dot.getAttribute("data-color");
            state.accentColor = color;
            document.body.setAttribute("data-accent", color);
            saveState();

            setTimeout(drawChart, 50);
        });
    });

    // Add manual transaction fire
    btnFire.addEventListener("click", () => {
        const desc = txDesc.value.trim();
        const val = parseFloat(txVal.value);
        const type = txType.value;
        const cat = txCat.value;

        if (desc === "" || isNaN(val) || val <= 0) {
            alert("Preencha os dados do lançamento corretamente!");
            return;
        }

        btnFire.style.transform = "scale(0.96)";
        setTimeout(() => { btnFire.style.transform = ""; }, 120);

        injectTransaction(desc, val, type, cat);

        txDesc.value = "";
        txVal.value = "";
    });

    // Clear logs button
    btnClear.addEventListener("click", () => {
        if (!confirm("Limpar todo o histórico de logs visíveis do terminal?")) return;
        
        state.transactions = [];
        saveState();
        loadTransactionsLogs();
        updateFinancialMetrics();
        drawChart();
    });

    // Toggle default active states for simulation button
    btnToggleSim.classList.toggle("active", state.autoSimActive);
    const spanText = btnToggleSim.querySelector("span");
    if (spanText) {
        spanText.textContent = `Fluxo Ativo: ${state.autoSimActive ? "ON" : "OFF"}`;
    }

    // Startup Execution
    updateFinancialMetrics();
    loadTransactionsLogs();
    setTimeout(drawChart, 200);

    if (state.autoSimActive) {
        setTimeout(runAutoSimulation, 2500);
    }

    // -------------------------------------------------------------
    // MULTI-PORTFOLIO SWITCHER WIREGUIDE
    // -------------------------------------------------------------
    if (portfolioSelector) {
        portfolioSelector.value = currentPortfolio;

        portfolioSelector.addEventListener("change", (e) => {
            const newPortfolio = e.target.value;
            if (newPortfolio === currentPortfolio) return;

            const workspace = document.querySelector(".main-workspace");
            if (workspace) {
                workspace.style.opacity = "0.2";
                workspace.style.transition = "opacity 0.2s ease-in-out";
            }

            setTimeout(() => {
                currentPortfolio = newPortfolio;
                localStorage.setItem("apex_current_portfolio", currentPortfolio);

                let newState = JSON.parse(localStorage.getItem("apex_state_" + currentPortfolio));
                if (!newState) {
                    newState = currentPortfolio === "Empresa" ? DEFAULT_EMPRESA_STATE : DEFAULT_PESSOAL_STATE;
                    localStorage.setItem("apex_state_" + currentPortfolio, JSON.stringify(newState));
                }

                state = newState;
                
                document.body.setAttribute("data-accent", state.accentColor);
                
                // Repopulate accentDots active styles
                themeDots.forEach(dot => {
                    dot.classList.toggle("active", dot.getAttribute("data-color") === state.accentColor);
                });

                loadConfigForm();
                updateFinancialMetrics();
                loadTransactionsLogs();
                
                const navDashboard = document.getElementById("nav-dashboard");
                if (navDashboard) navDashboard.click();

                if (workspace) {
                    workspace.style.opacity = "1";
                }
            }, 200);
        });
    }

    // -------------------------------------------------------------
    // JSON DATABASE EXPORT BACKUP WIREGUIDE
    // -------------------------------------------------------------
    if (btnExportBackup) {
        btnExportBackup.addEventListener("click", () => {
            const backupPayload = {
                version: "1.1.0",
                timestamp: new Date().toISOString(),
                portfolio: currentPortfolio,
                state: state
            };

            const jsonStr = JSON.stringify(backupPayload, null, 2);
            const dataUri = "data:application/json;charset=utf-8," + encodeURIComponent(jsonStr);

            const downloadAnchor = document.createElement("a");
            downloadAnchor.setAttribute("href", dataUri);
            downloadAnchor.setAttribute("download", `apexfinance_backup_${currentPortfolio.toLowerCase()}_${new Date().toISOString().slice(0, 10)}.json`);
            document.body.appendChild(downloadAnchor);
            downloadAnchor.click();
            document.body.removeChild(downloadAnchor);

            injectTransaction(`Backup Exportado: ${currentPortfolio}`, 0, "receita", "Backup");
        });
    }

    // -------------------------------------------------------------
    // JSON DATABASE IMPORT BACKUP WIREGUIDE
    // -------------------------------------------------------------
    if (btnTriggerImport && inputImportBackup) {
        btnTriggerImport.addEventListener("click", () => {
            inputImportBackup.click();
        });

        inputImportBackup.addEventListener("change", (e) => {
            const file = e.target.files[0];
            if (!file) return;

            if (importFileName) {
                importFileName.textContent = file.name;
            }

            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const parsedPayload = JSON.parse(event.target.result);

                    if (!parsedPayload.version || !parsedPayload.state || !parsedPayload.state.transactions) {
                        throw new Error("Formato de arquivo JSON inválido ou corrompido!");
                    }

                    if (!confirm(`⚠️ ATENÇÃO: Deseja realmente substituir a base de dados da carteira '${currentPortfolio}' pelo backup de data ${new Date(parsedPayload.timestamp).toLocaleString()}? Todos os dados atuais desta carteira serão apagados!`)) {
                        return;
                    }

                    state = parsedPayload.state;
                    saveState();

                    alert("Backup importado e restaurado com sucesso! Recarregando sistema...");
                    window.location.reload();
                } catch (err) {
                    alert(`Falha na restauração do backup: ${err.message}`);
                    if (importFileName) {
                        importFileName.textContent = "Erro na validação do arquivo";
                    }
                }
            };
            reader.readAsText(file);
        });
    }
});
