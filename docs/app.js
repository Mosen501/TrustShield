const notebookMetrics = {
  creditAuc: 0.782,
  creditBrier: 0.137,
  creditEce: 0.043,
  autoApprove: 32.5,
  refer: 59.0,
  autoDecline: 8.5,
  fraudSequentialAuc: 1.0,
  fraudSnapshotAuc: 0.977,
  falsePositiveReduction: 100.0
};

const creditModel = {
  intercept: { mean: -1.809, sd: 0.08 },
  reviewBand: { low: 0.25, high: 0.55 },
  approveThreshold: 0.15,
  declineThreshold: 0.5,
  referWidthThreshold: 40,
  scoreScale: { center: 700, slope: 60 },
  features: [
    {
      key: "payment_history",
      label: "Payment history",
      mean: 71.429,
      sd: 15.971,
      coefMean: -1.061,
      coefSd: 0.071,
      min: 0,
      max: 100,
      step: 1
    },
    {
      key: "credit_utilization",
      label: "Credit utilization",
      mean: 0.286,
      sd: 0.16,
      coefMean: 0.656,
      coefSd: 0.066,
      min: 0,
      max: 1,
      step: 0.01
    },
    {
      key: "income_stability",
      label: "Income stability",
      mean: 57.143,
      sd: 17.496,
      coefMean: -0.552,
      coefSd: 0.066,
      min: 0,
      max: 100,
      step: 1
    },
    {
      key: "debt_to_income",
      label: "Debt-to-income",
      mean: 0.35,
      sd: 0.15,
      coefMean: 0.55,
      coefSd: 0.069,
      min: 0,
      max: 1.2,
      step: 0.01
    },
    {
      key: "length_of_credit",
      label: "Credit history length",
      mean: 8,
      sd: 4,
      coefMean: -0.337,
      coefSd: 0.072,
      min: 0,
      max: 25,
      step: 0.1
    },
    {
      key: "recent_inquiries",
      label: "Recent inquiries",
      mean: 1.2,
      sd: 1.095,
      coefMean: 0.262,
      coefSd: 0.064,
      min: 0,
      max: 8,
      step: 1
    }
  ]
};

const fraudModel = {
  priorProbability: 0.0918,
  priorLogit: -2.291,
  alertThreshold: 0.75,
  monitorThreshold: 0.4,
  intercept: { mean: -4.898, sd: 0.223 },
  features: [
    {
      key: "device_mismatch",
      label: "Device mismatch",
      mean: 0.1,
      sd: 0.3,
      coefMean: 0.871,
      coefSd: 0.075
    },
    {
      key: "amount_anomaly",
      label: "Amount anomaly",
      mean: 0.18,
      sd: 1.137,
      coefMean: 1.906,
      coefSd: 0.139
    },
    {
      key: "velocity",
      label: "Velocity",
      mean: 1.22,
      sd: 1.287,
      coefMean: 1.548,
      coefSd: 0.108
    },
    {
      key: "new_payee",
      label: "New payee",
      mean: 0.117,
      sd: 0.322,
      coefMean: 0.689,
      coefSd: 0.079
    }
  ]
};

const creditPresets = [
  {
    id: "sme-borderline",
    title: "SME working capital",
    subtitle: "Mid-risk file with clear cashflow potential but visible leverage pressure.",
    values: {
      payment_history: 91,
      credit_utilization: 0.68,
      income_stability: 76,
      debt_to_income: 0.43,
      length_of_credit: 6.8,
      recent_inquiries: 4
    }
  },
  {
    id: "consumer-safe",
    title: "Consumer refinance",
    subtitle: "Strong repayment behavior and low revolving usage.",
    values: {
      payment_history: 97,
      credit_utilization: 0.18,
      income_stability: 85,
      debt_to_income: 0.24,
      length_of_credit: 11.2,
      recent_inquiries: 1
    }
  },
  {
    id: "startup-stress",
    title: "Startup line extension",
    subtitle: "Thin file with aggressive utilization and multiple fresh pulls.",
    values: {
      payment_history: 72,
      credit_utilization: 0.84,
      income_stability: 61,
      debt_to_income: 0.58,
      length_of_credit: 2.1,
      recent_inquiries: 6
    }
  },
  {
    id: "thin-file-review",
    title: "Young professional card upgrade",
    subtitle: "Good near-term signals, but not enough history for full automation.",
    values: {
      payment_history: 88,
      credit_utilization: 0.39,
      income_stability: 69,
      debt_to_income: 0.31,
      length_of_credit: 1.7,
      recent_inquiries: 2
    }
  }
];

const fraudSessionPresets = [
  {
    id: "retail-escalation",
    title: "Retail card escalation",
    subtitle: "Card-not-present pattern that compounds across the session.",
    transactions: [
      {
        title: "Coffee purchase",
        note: "Known pattern on a familiar device.",
        amount_anomaly: -0.4,
        velocity: 0,
        device_mismatch: 0,
        new_payee: 0
      },
      {
        title: "Electronics checkout",
        note: "Different device and a sharp jump in amount.",
        amount_anomaly: 2.1,
        velocity: 2,
        device_mismatch: 1,
        new_payee: 0
      },
      {
        title: "Transfer template added",
        note: "New payee appears immediately after the high-value purchase.",
        amount_anomaly: 0.2,
        velocity: 4,
        device_mismatch: 0,
        new_payee: 1
      },
      {
        title: "Wallet cash-out",
        note: "Rapid follow-up locks in the session-level risk signal.",
        amount_anomaly: 1.7,
        velocity: 5,
        device_mismatch: 0,
        new_payee: 1
      }
    ]
  },
  {
    id: "household-normal",
    title: "Household spending",
    subtitle: "Routine behavior spread across normal merchants.",
    transactions: [
      {
        title: "Fuel stop",
        note: "Typical merchant, typical time, typical amount.",
        amount_anomaly: -0.1,
        velocity: 0,
        device_mismatch: 0,
        new_payee: 0
      },
      {
        title: "Grocery basket",
        note: "Continuation on the same device with no abnormal sequence.",
        amount_anomaly: 0.1,
        velocity: 1,
        device_mismatch: 0,
        new_payee: 0
      },
      {
        title: "Subscription renewal",
        note: "Recurring digital payment with low incremental risk.",
        amount_anomaly: -0.2,
        velocity: 1,
        device_mismatch: 0,
        new_payee: 0
      }
    ]
  },
  {
    id: "mule-transfer",
    title: "Mule transfer chain",
    subtitle: "Transfer-heavy session where the evidence arrives late and then spikes.",
    transactions: [
      {
        title: "Account login",
        note: "Quiet opening event with no obvious flags.",
        amount_anomaly: -0.6,
        velocity: 0,
        device_mismatch: 0,
        new_payee: 0
      },
      {
        title: "Balance check",
        note: "Still low risk on its own.",
        amount_anomaly: -0.4,
        velocity: 1,
        device_mismatch: 0,
        new_payee: 0
      },
      {
        title: "New beneficiary added",
        note: "First structural signal appears.",
        amount_anomaly: 0.3,
        velocity: 2,
        device_mismatch: 1,
        new_payee: 1
      },
      {
        title: "High-value transfer",
        note: "Large anomaly and fast sequence push the session over the alert line.",
        amount_anomaly: 2.4,
        velocity: 5,
        device_mismatch: 1,
        new_payee: 1
      }
    ]
  }
];

const navItems = [
  {
    id: "overview",
    index: "01",
    title: "Overview",
    detail: "Portfolio signal and live model outputs."
  },
  {
    id: "credit",
    index: "02",
    title: "Credit Risk",
    detail: "Re-score applicants with posterior means."
  },
  {
    id: "fraud",
    index: "03",
    title: "Fraud Monitoring",
    detail: "Run sessions transaction by transaction."
  },
  {
    id: "queue",
    index: "04",
    title: "Operations Queue",
    detail: "Cases requiring human action."
  },
  {
    id: "validation",
    index: "05",
    title: "Validation",
    detail: "Notebook metrics and loaded parameters."
  }
];

const state = {
  screen: "overview",
  creditPresetId: creditPresets[0].id,
  creditDraftValues: cloneObject(creditPresets[0].values),
  creditScoredValues: cloneObject(creditPresets[0].values),
  lastCreditRunAt: nowStamp(),
  fraudSessionId: fraudSessionPresets[0].id,
  fraudStep: fraudSessionPresets[0].transactions.length,
  lastFraudRunAt: nowStamp()
};

let fraudPlaybackTimer = null;

function nowStamp() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
}

function cloneObject(value) {
  return JSON.parse(JSON.stringify(value));
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function sigmoid(value) {
  return 1 / (1 + Math.exp(-value));
}

function safeText(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function toneBadgeClass(tone) {
  return tone === "safe" ? "safe" : tone === "risk" ? "risk" : "warn";
}

function percentFromFraction(value, digits = 0) {
  return `${(value * 100).toFixed(digits)}%`;
}

function signedValue(value, digits = 2) {
  const rounded = value.toFixed(digits);
  return value > 0 ? `+${rounded}` : rounded;
}

function formatCreditField(key, value) {
  if (key === "credit_utilization" || key === "debt_to_income") {
    return `${Math.round(value * 100)}%`;
  }

  if (key === "length_of_credit") {
    return `${value.toFixed(1)} yrs`;
  }

  if (key === "recent_inquiries") {
    return `${Math.round(value)}`;
  }

  return `${Math.round(value)}`;
}

function formatFraudSignal(key, value) {
  if (key === "amount_anomaly") {
    return `${value >= 0 ? "+" : ""}${value.toFixed(1)} z`;
  }

  if (key === "velocity") {
    return `${Math.round(value)}`;
  }

  return value === 1 ? "Yes" : "No";
}

function scoreFromLogit(logit) {
  return clamp(
    creditModel.scoreScale.center - creditModel.scoreScale.slope * logit,
    300,
    850
  );
}

function getCreditPreset(id) {
  return creditPresets.find((preset) => preset.id === id) ?? creditPresets[0];
}

function getFraudSession(id) {
  return fraudSessionPresets.find((preset) => preset.id === id) ?? fraudSessionPresets[0];
}

function sameCreditValues(a, b) {
  return creditModel.features.every((feature) => Number(a[feature.key]) === Number(b[feature.key]));
}

function computeCreditResult(values) {
  const z90 = 1.645;
  const contributions = [];
  let logitMean = creditModel.intercept.mean;
  let logitVariance = creditModel.intercept.sd ** 2;

  creditModel.features.forEach((feature) => {
    const raw = Number(values[feature.key]);
    const zScore = (raw - feature.mean) / feature.sd;
    const riskContribution = feature.coefMean * zScore;
    const contributionSd = Math.abs(zScore) * feature.coefSd;

    logitMean += riskContribution;
    logitVariance += contributionSd ** 2;

    contributions.push({
      key: feature.key,
      label: feature.label,
      raw,
      zScore,
      riskContribution,
      contributionSd,
      ciLow: riskContribution - z90 * contributionSd,
      ciHigh: riskContribution + z90 * contributionSd
    });
  });

  const logitSd = Math.sqrt(logitVariance);
  const defaultProbability = sigmoid(logitMean);
  const defaultLo = sigmoid(logitMean - z90 * logitSd);
  const defaultHi = sigmoid(logitMean + z90 * logitSd);
  const scoreMean = scoreFromLogit(logitMean);
  const scoreA = scoreFromLogit(logitMean - z90 * logitSd);
  const scoreB = scoreFromLogit(logitMean + z90 * logitSd);
  const scoreLo = Math.min(scoreA, scoreB);
  const scoreHi = Math.max(scoreA, scoreB);
  const ciWidth = scoreHi - scoreLo;

  let routeLabel = "Manual review";
  let tone = "warn";
  let routeReason = "The score is directionally useful, but the uncertainty band is still too wide for automation.";

  if (defaultProbability > 0.8) {
    routeLabel = "Auto-decline";
    tone = "risk";
    routeReason = "Default risk is decisively elevated even after carrying the uncertainty band through the score.";
  } else if (ciWidth > creditModel.referWidthThreshold || (
    defaultProbability >= creditModel.reviewBand.low &&
    defaultProbability <= creditModel.reviewBand.high
  )) {
    routeLabel = "Manual review";
    tone = "warn";
    routeReason = "The posterior sits in the review band or carries too much spread for a straight-through decision.";
  } else if (defaultProbability < creditModel.approveThreshold) {
    routeLabel = "Auto-approve";
    tone = "safe";
    routeReason = "Low default probability and a tighter score band make this suitable for straight-through approval.";
  } else if (defaultProbability > creditModel.declineThreshold) {
    routeLabel = "Auto-decline";
    tone = "risk";
    routeReason = "The model still sees material downside even after accounting for uncertainty.";
  }

  const riskDrivers = contributions
    .filter((item) => item.riskContribution > 0)
    .sort((a, b) => b.riskContribution - a.riskContribution)
    .slice(0, 2);
  const protectiveDrivers = contributions
    .filter((item) => item.riskContribution < 0)
    .sort((a, b) => a.riskContribution - b.riskContribution)
    .slice(0, 2);

  const summary = [
    riskDrivers.length
      ? `Main risk lift: ${riskDrivers.map((item) => item.label).join(" and ")}.`
      : "No feature is materially lifting default risk in this scenario.",
    protectiveDrivers.length
      ? `Main protection: ${protectiveDrivers.map((item) => item.label).join(" and ")}.`
      : "Protective signals are limited in this scenario."
  ].join(" ");

  return {
    values,
    contributions,
    logitMean,
    logitSd,
    defaultProbability,
    defaultLo,
    defaultHi,
    scoreMean,
    scoreLo,
    scoreHi,
    ciWidth,
    routeLabel,
    tone,
    routeReason,
    summary
  };
}

function computeFraudSession(session, stepCount) {
  const z90 = 1.645;
  const visibleSteps = clamp(stepCount, 0, session.transactions.length);
  let cumulativeMean = fraudModel.priorLogit;
  let cumulativeVariance = 0;
  const results = session.transactions.map((transaction, index) => {
    let signalMean = 0;
    let signalVariance = 0;
    const featureBreakdown = [];

    fraudModel.features.forEach((feature) => {
      const raw = Number(transaction[feature.key]);
      const zScore = (raw - feature.mean) / feature.sd;
      const contribution = feature.coefMean * zScore;
      const contributionSd = Math.abs(zScore) * feature.coefSd;

      signalMean += contribution;
      signalVariance += contributionSd ** 2;
      featureBreakdown.push({
        key: feature.key,
        label: feature.label,
        raw,
        zScore,
        contribution
      });
    });

    cumulativeMean += signalMean;
    cumulativeVariance += signalVariance;

    const singleTransactionProbability = sigmoid(fraudModel.intercept.mean + signalMean);
    const cumulativeSd = Math.sqrt(cumulativeVariance);
    const cumulativeProbability = sigmoid(cumulativeMean);
    const cumulativeLo = sigmoid(cumulativeMean - z90 * cumulativeSd);
    const cumulativeHi = sigmoid(cumulativeMean + z90 * cumulativeSd);

    return {
      index,
      title: transaction.title,
      note: transaction.note,
      values: transaction,
      signalMean,
      signalSd: Math.sqrt(signalVariance),
      featureBreakdown,
      singleTransactionProbability,
      cumulativeProbability,
      cumulativeLo,
      cumulativeHi
    };
  });

  const visibleResults = results.slice(0, visibleSteps);
  const current = visibleResults.at(-1);
  const currentProbability = current ? current.cumulativeProbability : fraudModel.priorProbability;
  const currentLo = current ? current.cumulativeLo : fraudModel.priorProbability;
  const currentHi = current ? current.cumulativeHi : fraudModel.priorProbability;
  const snapshotProbability = results[0]?.singleTransactionProbability ?? fraudModel.priorProbability;
  const finalProbability = results.at(-1)?.cumulativeProbability ?? fraudModel.priorProbability;

  let statusLabel = "Allow";
  let tone = "safe";
  let recommendation = "Keep the session live and continue passive monitoring.";

  if (currentProbability >= fraudModel.alertThreshold) {
    statusLabel = "Escalate";
    tone = "risk";
    recommendation = "Pause the session, trigger step-up authentication, and route to fraud operations.";
  } else if (currentProbability >= fraudModel.monitorThreshold) {
    statusLabel = "Monitor";
    tone = "warn";
    recommendation = "Keep the session active but place it under active monitoring until more evidence arrives.";
  }

  return {
    session,
    visibleSteps,
    totalSteps: session.transactions.length,
    results,
    visibleResults,
    currentProbability,
    currentLo,
    currentHi,
    snapshotProbability,
    finalProbability,
    statusLabel,
    tone,
    recommendation
  };
}

function scoreAllCreditPresets() {
  return creditPresets.map((preset) => ({
    preset,
    result: computeCreditResult(preset.values)
  }));
}

function scoreAllFraudSessions() {
  return fraudSessionPresets.map((session) => ({
    session,
    run: computeFraudSession(session, session.transactions.length)
  }));
}

function buildQueueItems() {
  const items = [];

  scoreAllCreditPresets().forEach(({ preset, result }) => {
    if (result.routeLabel === "Auto-approve") {
      return;
    }

    items.push({
      type: "Credit",
      tone: result.tone,
      title: preset.title,
      reason: result.routeReason,
      metric: `${percentFromFraction(result.defaultProbability)} default probability`,
      nextAction: result.routeLabel === "Auto-decline" ? "Decline with explanation" : "Underwriter review"
    });
  });

  scoreAllFraudSessions().forEach(({ session, run }) => {
    if (run.finalProbability < fraudModel.monitorThreshold) {
      return;
    }

    items.push({
      type: "Fraud",
      tone: run.finalProbability >= fraudModel.alertThreshold ? "risk" : "warn",
      title: session.title,
      reason: session.subtitle,
      metric: `${percentFromFraction(run.finalProbability)} session probability`,
      nextAction: run.finalProbability >= fraudModel.alertThreshold ? "Escalate immediately" : "Analyst monitoring"
    });
  });

  return items;
}

function scoreToX(score) {
  const minScore = 520;
  const maxScore = 760;
  return 28 + ((clamp(score, minScore, maxScore) - minScore) / (maxScore - minScore)) * 304;
}

function scoreBandSvg(result) {
  const low = scoreToX(result.scoreLo);
  const mean = scoreToX(result.scoreMean);
  const high = scoreToX(result.scoreHi);

  return `
    <svg viewBox="0 0 360 92" role="img" aria-label="Posterior score band">
      <text x="28" y="20" fill="#5f6d78" font-size="11">520</text>
      <text x="150" y="20" fill="#5f6d78" font-size="11">640</text>
      <text x="272" y="20" fill="#5f6d78" font-size="11">760</text>
      <rect x="28" y="38" width="304" height="14" rx="7" fill="rgba(16, 32, 51, 0.08)"></rect>
      <rect x="${low.toFixed(1)}" y="38" width="${Math.max(8, high - low).toFixed(1)}" height="14" rx="7" fill="rgba(192, 141, 47, 0.42)"></rect>
      <line x1="${mean.toFixed(1)}" y1="30" x2="${mean.toFixed(1)}" y2="68" stroke="#153954" stroke-width="3"></line>
      <circle cx="${mean.toFixed(1)}" cy="45" r="7" fill="#0c7f74" stroke="#ffffff" stroke-width="3"></circle>
      <text x="${mean.toFixed(1)}" y="84" text-anchor="middle" fill="#102033" font-size="12" font-weight="700">Posterior score ${result.scoreMean.toFixed(0)}</text>
    </svg>
  `;
}

function contributionBar(item) {
  const scale = Math.min(100, Math.abs(item.riskContribution) / 1.15 * 100);
  const start = item.riskContribution >= 0 ? 50 : 50 - scale;
  const color = item.riskContribution >= 0 ? "#c8563c" : "#0c7f74";
  const tone = item.riskContribution >= 0 ? "Raises default risk" : "Reduces default risk";

  return `
    <div class="contrib-item">
      <div class="contrib-header">
        <div>
          <strong>${safeText(item.label)}</strong>
          <small>${tone} · 90% band ${signedValue(item.ciLow)} to ${signedValue(item.ciHigh)}</small>
        </div>
        <strong>${signedValue(item.riskContribution)}</strong>
      </div>
      <div class="contrib-track" aria-hidden="true">
        <span class="contrib-bar" style="left:${start}%; width:${scale}%; background:${color};"></span>
      </div>
    </div>
  `;
}

function fraudTimelineSvg(run) {
  const width = 420;
  const height = 210;
  const left = 34;
  const right = 24;
  const top = 24;
  const bottom = 34;
  const innerWidth = width - left - right;
  const innerHeight = height - top - bottom;
  const thresholdY = top + innerHeight * (1 - fraudModel.alertThreshold);

  const stepCount = run.results.length;
  const visiblePoints = run.visibleResults.map((step, index) => {
    const x = left + (stepCount === 1 ? innerWidth / 2 : (innerWidth / (stepCount - 1)) * index);
    const y = top + innerHeight * (1 - step.cumulativeProbability);
    return { x, y, step };
  });

  const allLabels = run.results
    .map((step, index) => {
      const x = left + (stepCount === 1 ? innerWidth / 2 : (innerWidth / (stepCount - 1)) * index);
      return `<text x="${x.toFixed(1)}" y="${height - 10}" text-anchor="middle" fill="#5f6d78" font-size="11">T${index + 1}</text>`;
    })
    .join("");

  if (visiblePoints.length === 0) {
    return `
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Sequential fraud score timeline">
        <text x="0" y="28" fill="#5f6d78" font-size="11">1.0</text>
        <text x="0" y="${top + innerHeight / 2}" fill="#5f6d78" font-size="11">0.5</text>
        <text x="0" y="${height - 30}" fill="#5f6d78" font-size="11">0.0</text>
        <line x1="${left}" y1="${top}" x2="${left}" y2="${top + innerHeight}" stroke="rgba(16, 32, 51, 0.12)"></line>
        <line x1="${left}" y1="${top + innerHeight}" x2="${width - right}" y2="${top + innerHeight}" stroke="rgba(16, 32, 51, 0.12)"></line>
        <line x1="${left}" y1="${thresholdY.toFixed(1)}" x2="${width - right}" y2="${thresholdY.toFixed(1)}" stroke="#c08d2f" stroke-dasharray="6 6"></line>
        <text x="${width - right}" y="${thresholdY - 8}" text-anchor="end" fill="#c08d2f" font-size="11">Alert threshold</text>
        <text x="${width / 2}" y="${height / 2}" text-anchor="middle" fill="#5f6d78" font-size="13">Run the session to populate the trajectory.</text>
        ${allLabels}
      </svg>
    `;
  }

  const linePath = visiblePoints
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L ${visiblePoints.at(-1).x.toFixed(1)} ${(top + innerHeight).toFixed(1)} L ${visiblePoints[0].x.toFixed(1)} ${(top + innerHeight).toFixed(1)} Z`;
  const dots = visiblePoints
    .map(
      (point) => `
        <circle cx="${point.x.toFixed(1)}" cy="${point.y.toFixed(1)}" r="5.5" fill="#153954" stroke="#fff" stroke-width="3"></circle>
      `
    )
    .join("");

  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Sequential fraud score timeline">
      <text x="0" y="28" fill="#5f6d78" font-size="11">1.0</text>
      <text x="0" y="${top + innerHeight / 2}" fill="#5f6d78" font-size="11">0.5</text>
      <text x="0" y="${height - 30}" fill="#5f6d78" font-size="11">0.0</text>
      <line x1="${left}" y1="${top}" x2="${left}" y2="${top + innerHeight}" stroke="rgba(16, 32, 51, 0.12)"></line>
      <line x1="${left}" y1="${top + innerHeight}" x2="${width - right}" y2="${top + innerHeight}" stroke="rgba(16, 32, 51, 0.12)"></line>
      <line x1="${left}" y1="${thresholdY.toFixed(1)}" x2="${width - right}" y2="${thresholdY.toFixed(1)}" stroke="#c08d2f" stroke-dasharray="6 6"></line>
      <text x="${width - right}" y="${thresholdY - 8}" text-anchor="end" fill="#c08d2f" font-size="11">Alert threshold</text>
      <path d="${areaPath}" fill="rgba(12, 127, 116, 0.14)"></path>
      <path d="${linePath}" fill="none" stroke="#0c7f74" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path>
      ${dots}
      ${allLabels}
    </svg>
  `;
}

function queueItemTemplate(item) {
  return `
    <div class="queue-item">
      <div class="queue-icon">${safeText(item.type[0])}</div>
      <div>
        <span class="badge ${toneBadgeClass(item.tone)}">${safeText(item.type)}</span>
        <strong>${safeText(item.title)}</strong>
        <p>${safeText(item.reason)}</p>
      </div>
      <div class="queue-stat">
        <span>Signal</span>
        <strong>${safeText(item.metric)}</strong>
      </div>
      <div class="queue-stat">
        <span>Next action</span>
        <strong>${safeText(item.nextAction)}</strong>
      </div>
    </div>
  `;
}

function parameterTableRow(label, mean, sd) {
  return `
    <tr>
      <th>${safeText(label)}</th>
      <td>${safeText(mean.toFixed(3))}</td>
      <td>${safeText(sd.toFixed(3))}</td>
    </tr>
  `;
}

function renderOverviewScreen(creditResult, fraudRun) {
  const routingMix = [
    { label: "Auto-approve", value: notebookMetrics.autoApprove, color: "#0c7f74", tone: "safe" },
    { label: "Manual review", value: notebookMetrics.refer, color: "#c08d2f", tone: "warn" },
    { label: "Auto-decline", value: notebookMetrics.autoDecline, color: "#c8563c", tone: "risk" }
  ];

  const approveStop = routingMix[0].value;
  const reviewStop = routingMix[0].value + routingMix[1].value;
  const liveQueue = buildQueueItems();

  return `
    <section class="screen ${state.screen === "overview" ? "active" : ""}">
      <header class="screen-header">
        <div>
          <h2>Explainable Bayesian decisions for credit risk and fraud operations.</h2>
          <p>
            This prototype scores new test scenarios with posterior mean parameters loaded from the trained notebook.
            It shows the decision, the uncertainty band, and the session evidence path in a format that feels operational.
          </p>
        </div>
        <div class="header-tools">
          <span class="pill"><strong>Credit engine</strong> posterior mean coefficients</span>
          <span class="pill"><strong>Fraud engine</strong> sequential session update</span>
          <span class="pill"><strong>Notebook source</strong> July 3, 2026</span>
        </div>
      </header>

      <div class="panel hero-panel">
        <div class="hero-grid">
          <div>
            <p class="eyebrow">Live inference bench</p>
            <h1 class="headline">Posterior scores for <span>new credit cases</span>. Session risk that <span>builds with evidence</span>.</h1>
            <p class="lead">
              The same notebook that produced the project metrics is now driving the prototype logic.
              Judges can switch cases, re-score applicants, and run fraud sessions transaction by transaction.
            </p>
            <div class="signal-strip">
              <span class="signal">Credit AUC ${notebookMetrics.creditAuc.toFixed(3)}</span>
              <span class="signal">Fraud seq AUC ${notebookMetrics.fraudSequentialAuc.toFixed(3)}</span>
              <span class="signal">False positives cut ${notebookMetrics.falsePositiveReduction.toFixed(0)}%</span>
            </div>
          </div>

          <div class="stack">
            <div class="panel">
              <div class="panel-title">
                <div>
                  <h3>Live credit result</h3>
                  <p>${safeText(getCreditPreset(state.creditPresetId).title)} scored at ${safeText(state.lastCreditRunAt)}</p>
                </div>
              </div>
              <div class="mini-metrics">
                <div class="mini-metric">
                  <span>Route</span>
                  <strong>${safeText(creditResult.routeLabel)}</strong>
                </div>
                <div class="mini-metric">
                  <span>Posterior score</span>
                  <strong>${creditResult.scoreMean.toFixed(0)}</strong>
                </div>
                <div class="mini-metric">
                  <span>Default probability</span>
                  <strong>${percentFromFraction(creditResult.defaultProbability)}</strong>
                </div>
                <div class="mini-metric">
                  <span>90% band</span>
                  <strong>${creditResult.scoreLo.toFixed(0)}-${creditResult.scoreHi.toFixed(0)}</strong>
                </div>
              </div>
            </div>

            <div class="panel">
              <div class="panel-title">
                <div>
                  <h3>Live fraud result</h3>
                  <p>${safeText(getFraudSession(state.fraudSessionId).title)} scored through transaction ${fraudRun.visibleSteps}/${fraudRun.totalSteps}</p>
                </div>
              </div>
              <div class="mini-metrics">
                <div class="mini-metric">
                  <span>Status</span>
                  <strong>${safeText(fraudRun.statusLabel)}</strong>
                </div>
                <div class="mini-metric">
                  <span>Sequential risk</span>
                  <strong>${percentFromFraction(fraudRun.currentProbability)}</strong>
                </div>
                <div class="mini-metric">
                  <span>Snapshot risk</span>
                  <strong>${percentFromFraction(fraudRun.snapshotProbability)}</strong>
                </div>
                <div class="mini-metric">
                  <span>Threshold</span>
                  <strong>${percentFromFraction(fraudModel.alertThreshold)}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="metrics-grid">
          <div class="metric-card">
            <span class="metric-label">Credit Calibration</span>
            <span class="metric-value">${notebookMetrics.creditEce.toFixed(3)}</span>
            <p class="metric-note">Expected calibration error from the notebook test set.</p>
          </div>
          <div class="metric-card">
            <span class="metric-label">Brier Score</span>
            <span class="metric-value">${notebookMetrics.creditBrier.toFixed(3)}</span>
            <p class="metric-note">Probability quality stays strong enough for a judge-facing prototype.</p>
          </div>
          <div class="metric-card">
            <span class="metric-label">Sequential Lift</span>
            <span class="metric-value">${(notebookMetrics.fraudSequentialAuc - notebookMetrics.fraudSnapshotAuc).toFixed(3)}</span>
            <p class="metric-note">Gap between full-session fraud scoring and first-transaction scoring.</p>
          </div>
          <div class="metric-card">
            <span class="metric-label">Actionable Queue</span>
            <span class="metric-value">${safeText(String(liveQueue.length))}</span>
            <p class="metric-note">Model-derived review and escalation items across the scenario library.</p>
          </div>
        </div>
      </div>

      <div class="grid cols-2" style="margin-top: 1rem;">
        <div class="panel">
          <div class="panel-title">
            <div>
              <h3>Credit routing from the notebook</h3>
              <p>Portfolio mix in the held-out simulation used for the pitch.</p>
            </div>
          </div>
          <div class="donut-wrap">
            <div class="donut" style="background: conic-gradient(${routingMix[0].color} 0 ${approveStop}%, ${routingMix[1].color} ${approveStop}% ${reviewStop}%, ${routingMix[2].color} ${reviewStop}% 100%);">
              <div class="donut-center">
                <div>
                  <strong>${routingMix[1].value.toFixed(0)}%</strong>
                  <div>review</div>
                </div>
              </div>
            </div>
            <div class="legend">
              ${routingMix.map((item) => `
                <div class="legend-item">
                  <span class="legend-swatch" style="background:${item.color};"></span>
                  <div>
                    <strong>${safeText(item.label)}</strong>
                    <small>${item.label === "Manual review" ? "Borderline or high-uncertainty cases" : item.label === "Auto-approve" ? "Confident low-risk decisions" : "Confident high-risk decisions"}</small>
                  </div>
                  <strong>${item.value.toFixed(1)}%</strong>
                </div>
              `).join("")}
            </div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-title">
            <div>
              <h3>Loaded model behavior</h3>
              <p>The prototype is not replaying slides. It is computing from the notebook coefficients.</p>
            </div>
          </div>
          <ul class="checklist">
            <li><span class="check">1</span><span>Credit decisions use the trained posterior means and feature standardization from the simulation setup.</span></li>
            <li><span class="check">2</span><span>Uncertainty bands come from coefficient spread, so a wide interval naturally triggers manual review.</span></li>
            <li><span class="check">3</span><span>Fraud status changes only as session evidence accumulates, which shows the value of sequential monitoring.</span></li>
          </ul>
        </div>
      </div>
    </section>
  `;
}

function renderCreditScreen(creditResult) {
  const preset = getCreditPreset(state.creditPresetId);
  const creditDirty = !sameCreditValues(state.creditDraftValues, state.creditScoredValues);

  return `
    <section class="screen ${state.screen === "credit" ? "active" : ""}">
      <header class="screen-header">
        <div>
          <h2>Re-score new applicants with the notebook’s posterior means.</h2>
          <p>
            Load a scenario, adjust the underwriting features, and run the Bayesian credit decision again.
            The route and score band update from the model parameters rather than from hard-coded case text.
          </p>
        </div>
        <div class="header-tools">
          <span class="pill"><strong>Loaded intercept</strong> ${creditModel.intercept.mean.toFixed(3)}</span>
          <span class="pill"><strong>Last run</strong> ${safeText(state.lastCreditRunAt)}</span>
          <span class="pill"><strong>Status</strong> ${creditDirty ? "Inputs edited" : "Scored"}</span>
        </div>
      </header>

      <div class="grid cols-2">
        <div class="panel">
          <div class="panel-title">
            <div>
              <h3>Scenario library</h3>
              <p>Predefined test applicants built to demonstrate approval, review, and decline states.</p>
            </div>
          </div>
          <div class="list-grid">
            ${creditPresets.map((item) => `
              <button class="selector-card ${item.id === state.creditPresetId ? "active" : ""}" data-credit-preset="${item.id}">
                <strong>${safeText(item.title)}</strong>
                <p>${safeText(item.subtitle)}</p>
              </button>
            `).join("")}
          </div>

          <div class="panel-title" style="margin-top: 1rem;">
            <div>
              <h3>Applicant inputs</h3>
              <p>Each control feeds directly into the standardized feature vector used by the trained model.</p>
            </div>
          </div>
          <div class="control-grid">
            ${creditModel.features.map((feature) => `
              <label class="control">
                <div class="control-head">
                  <strong>${safeText(feature.label)}</strong>
                  <span data-credit-display="${feature.key}">${safeText(formatCreditField(feature.key, state.creditDraftValues[feature.key]))}</span>
                </div>
                <input
                  type="range"
                  min="${feature.min}"
                  max="${feature.max}"
                  step="${feature.step}"
                  value="${state.creditDraftValues[feature.key]}"
                  data-credit-input="${feature.key}"
                />
              </label>
            `).join("")}
          </div>
          <div class="btn-row">
            <button class="btn-primary" data-credit-action="run">Run decision</button>
            <button class="btn-secondary" data-credit-action="reset">Reset to preset</button>
          </div>
          <p class="hint">
            ${creditDirty
              ? "Inputs have changed. Re-run the decision to update the posterior score and route."
              : `Preset loaded: ${safeText(preset.title)}.`}
          </p>
        </div>

        <div class="panel">
          <div class="detail-header">
            <div>
              <span class="badge ${toneBadgeClass(creditResult.tone)}">${safeText(creditResult.routeLabel)}</span>
              <h3>${safeText(preset.title)}</h3>
              <p>${safeText(creditResult.routeReason)}</p>
            </div>
          </div>

          <div class="mini-metrics">
            <div class="mini-metric">
              <span>Posterior score</span>
              <strong>${creditResult.scoreMean.toFixed(0)}</strong>
            </div>
            <div class="mini-metric">
              <span>Default probability</span>
              <strong>${percentFromFraction(creditResult.defaultProbability)}</strong>
            </div>
            <div class="mini-metric">
              <span>90% score band</span>
              <strong>${creditResult.scoreLo.toFixed(0)}-${creditResult.scoreHi.toFixed(0)}</strong>
            </div>
            <div class="mini-metric">
              <span>Band width</span>
              <strong>${creditResult.ciWidth.toFixed(1)} pts</strong>
            </div>
          </div>

          <div class="score-band">
            <div class="panel-title">
              <div>
                <h4>Posterior score range</h4>
                <p>Wide bands slow automation down. Narrow bands support straight-through handling.</p>
              </div>
            </div>
            ${scoreBandSvg(creditResult)}
          </div>

          <div class="panel" style="margin-top: 1rem; padding: 1rem;">
            <div class="panel-title">
              <div>
                <h4>Decision summary</h4>
                <p>${safeText(creditResult.summary)}</p>
              </div>
            </div>
          </div>

          <div class="section-split">
            <div>
              <div class="panel-title">
                <div>
                  <h4>Feature contribution to default risk</h4>
                  <p>Positive bars lift default risk. Negative bars reduce it.</p>
                </div>
              </div>
              <div class="contrib-list">
                ${creditResult.contributions.map(contributionBar).join("")}
              </div>
            </div>

            <div>
              <div class="panel-title">
                <div>
                  <h4>Scored applicant inputs</h4>
                  <p>These are the values that generated the current decision run.</p>
                </div>
              </div>
              <div class="feature-grid">
                ${creditModel.features.map((feature) => `
                  <div class="feature-card">
                    <span>${safeText(feature.label)}</span>
                    <strong>${safeText(formatCreditField(feature.key, creditResult.values[feature.key]))}</strong>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function fraudSignalChips(transaction) {
  const chips = [];

  if (transaction.values.device_mismatch === 1) {
    chips.push("Device mismatch");
  } else {
    chips.push("Known device");
  }

  if (transaction.values.new_payee === 1) {
    chips.push("New payee");
  }

  chips.push(`Amount ${formatFraudSignal("amount_anomaly", transaction.values.amount_anomaly)}`);
  chips.push(`Velocity ${formatFraudSignal("velocity", transaction.values.velocity)}`);

  return chips;
}

function renderFraudScreen(fraudRun) {
  const session = getFraudSession(state.fraudSessionId);

  return `
    <section class="screen ${state.screen === "fraud" ? "active" : ""}">
      <header class="screen-header">
        <div>
          <h2>Run fraud sessions transaction by transaction.</h2>
          <p>
            The session engine starts from the notebook base rate and adds evidence as each transaction arrives.
            That makes the fraud story feel live instead of retrospective.
          </p>
        </div>
        <div class="header-tools">
          <span class="pill"><strong>Prior</strong> ${percentFromFraction(fraudModel.priorProbability, 1)}</span>
          <span class="pill"><strong>Alert line</strong> ${percentFromFraction(fraudModel.alertThreshold)}</span>
          <span class="pill"><strong>Last run</strong> ${safeText(state.lastFraudRunAt)}</span>
        </div>
      </header>

      <div class="grid cols-2">
        <div class="panel">
          <div class="panel-title">
            <div>
              <h3>Session library</h3>
              <p>Predefined sequences designed to show why single-transaction scoring misses important context.</p>
            </div>
          </div>
          <div class="list-grid">
            ${fraudSessionPresets.map((item) => `
              <button class="selector-card ${item.id === state.fraudSessionId ? "active" : ""}" data-fraud-session="${item.id}">
                <strong>${safeText(item.title)}</strong>
                <p>${safeText(item.subtitle)}</p>
                <small>${safeText(`${item.transactions.length} transactions in scenario`)}</small>
              </button>
            `).join("")}
          </div>

          <div class="panel-title" style="margin-top: 1rem;">
            <div>
              <h3>Session controls</h3>
              <p>Advance one transaction at a time or play the full sequence.</p>
            </div>
          </div>
          <div class="btn-row">
            <button class="btn-primary" data-fraud-action="play">Play full session</button>
            <button class="btn-secondary" data-fraud-action="next">Next transaction</button>
            <button class="btn-secondary" data-fraud-action="reset">Reset session</button>
          </div>
          <p class="hint">
            ${safeText(session.title)} is currently scored through transaction ${fraudRun.visibleSteps} of ${fraudRun.totalSteps}.
          </p>
        </div>

        <div class="panel">
          <div class="detail-header">
            <div>
              <span class="badge ${toneBadgeClass(fraudRun.tone)}">${safeText(fraudRun.statusLabel)}</span>
              <h3>${safeText(session.title)}</h3>
              <p>${safeText(session.subtitle)}</p>
            </div>
          </div>

          <div class="mini-metrics">
            <div class="mini-metric">
              <span>Transactions scored</span>
              <strong>${safeText(`${fraudRun.visibleSteps}/${fraudRun.totalSteps}`)}</strong>
            </div>
            <div class="mini-metric">
              <span>Sequential risk</span>
              <strong>${percentFromFraction(fraudRun.currentProbability)}</strong>
            </div>
            <div class="mini-metric">
              <span>90% band</span>
              <strong>${percentFromFraction(fraudRun.currentLo)}-${percentFromFraction(fraudRun.currentHi)}</strong>
            </div>
            <div class="mini-metric">
              <span>Snapshot risk</span>
              <strong>${percentFromFraction(fraudRun.snapshotProbability)}</strong>
            </div>
          </div>

          <div class="timeline">
            <div class="panel-title">
              <div>
                <h4>Sequential posterior trajectory</h4>
                <p>The curve only rises when enough corroborating evidence enters the session.</p>
              </div>
            </div>
            ${fraudTimelineSvg(fraudRun)}
          </div>

          <div class="txn-grid">
            ${
              fraudRun.visibleResults.length === 0
                ? `
                  <div class="txn-card">
                    <strong>No transactions have been scored yet.</strong>
                    <p>Run the session to watch the posterior move from the base rate toward a decision.</p>
                  </div>
                `
                : fraudRun.visibleResults.map((transaction, index) => `
                  <div class="txn-card">
                    <div class="row">
                      <strong>T${index + 1} · ${safeText(transaction.title)}</strong>
                      <span class="badge ${transaction.cumulativeProbability >= fraudModel.alertThreshold ? "risk" : transaction.cumulativeProbability >= fraudModel.monitorThreshold ? "warn" : "safe"}">${percentFromFraction(transaction.cumulativeProbability)}</span>
                    </div>
                    <p>${safeText(transaction.note)}</p>
                    <div class="row">
                      <small>Single transaction score ${percentFromFraction(transaction.singleTransactionProbability)}</small>
                      <small>Session band ${percentFromFraction(transaction.cumulativeLo)}-${percentFromFraction(transaction.cumulativeHi)}</small>
                    </div>
                    <div class="chip-row" style="margin-top: 0.65rem;">
                      ${fraudSignalChips(transaction).map((chip) => `<span class="chip">${safeText(chip)}</span>`).join("")}
                    </div>
                  </div>
                `).join("")
            }
          </div>

          <div class="action-card">
            <span class="metric-label" style="color: rgba(255, 255, 255, 0.68);">Recommended action</span>
            <h4 style="margin: 0.4rem 0 0;">${safeText(fraudRun.recommendation)}</h4>
            <p>Snapshot risk alone would not tell the full story here. The session route follows accumulated evidence.</p>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderQueueScreen() {
  const queueItems = buildQueueItems();

  return `
    <section class="screen ${state.screen === "queue" ? "active" : ""}">
      <header class="screen-header">
        <div>
          <h2>Human action queue generated from the scenario library.</h2>
          <p>
            The queue shows where automation stops and expert judgment begins.
            Each item comes from the same scoring logic used in the credit and fraud workbenches.
          </p>
        </div>
        <div class="header-tools">
          <span class="pill"><strong>Queue size</strong> ${safeText(String(queueItems.length))}</span>
          <span class="pill"><strong>Credit review</strong> uncertainty-aware routing</span>
        </div>
      </header>

      <div class="panel">
        <div class="panel-title">
          <div>
            <h3>Operational cases</h3>
            <p>Review, decline, and escalation states produced by the loaded parameters.</p>
          </div>
        </div>
        <div class="queue-list">
          ${queueItems.map(queueItemTemplate).join("")}
        </div>
      </div>

      <div class="grid cols-3" style="margin-top: 1rem;">
        <div class="panel">
          <div class="panel-title">
            <div>
              <h3>Credit policy takeaway</h3>
              <p>The model automates only what it understands clearly.</p>
            </div>
          </div>
          <ul class="checklist">
            <li><span class="check">✓</span><span>Low-risk, narrow-band applicants move straight through.</span></li>
            <li><span class="check">✓</span><span>Borderline or wide-band cases are routed to underwriters.</span></li>
            <li><span class="check">✓</span><span>Declines still retain a feature-level explanation.</span></li>
          </ul>
        </div>

        <div class="panel">
          <div class="panel-title">
            <div>
              <h3>Fraud policy takeaway</h3>
              <p>Escalation strength depends on how evidence accumulates across the session.</p>
            </div>
          </div>
          <ul class="checklist">
            <li><span class="check">1</span><span>Low-risk sessions remain active without noisy intervention.</span></li>
            <li><span class="check">2</span><span>Monitoring begins before a full block if the sequence turns abnormal.</span></li>
            <li><span class="check">3</span><span>Step-up authentication is reserved for strong session-level evidence.</span></li>
          </ul>
        </div>

        <div class="panel">
          <div class="panel-title">
            <div>
              <h3>Why this matters</h3>
              <p>Judges can see the operational bridge from model output to analyst workflow.</p>
            </div>
          </div>
          <p class="lead" style="font-size: 1rem; margin: 0;">
            Clear automation boundaries make the solution easier to trust, easier to audit, and easier to position for regulated environments.
          </p>
        </div>
      </div>
    </section>
  `;
}

function renderValidationScreen() {
  return `
    <section class="screen ${state.screen === "validation" ? "active" : ""}">
      <header class="screen-header">
        <div>
          <h2>Notebook metrics and parameters loaded into the prototype.</h2>
          <p>
            These are the values powering the live scoring logic.
            The front end standardizes inputs, applies posterior means, and estimates uncertainty from coefficient spread.
          </p>
        </div>
        <div class="header-tools">
          <span class="pill"><strong>Credit AUC</strong> ${notebookMetrics.creditAuc.toFixed(3)}</span>
          <span class="pill"><strong>Fraud snapshot AUC</strong> ${notebookMetrics.fraudSnapshotAuc.toFixed(3)}</span>
          <span class="pill"><strong>Fraud sequential AUC</strong> ${notebookMetrics.fraudSequentialAuc.toFixed(3)}</span>
        </div>
      </header>

      <div class="validation-grid">
        <div class="validation-card">
          <span class="metric-label">Credit Brier score</span>
          <strong>${notebookMetrics.creditBrier.toFixed(3)}</strong>
          <div class="meter" aria-hidden="true">
            <div class="meter-fill" style="width:68%; background:#153954;"></div>
          </div>
          <div class="meter-caption">
            <span>Weak</span>
            <span>Strong</span>
          </div>
          <p>Lower is better. This supports the probability outputs used in the credit workbench.</p>
        </div>
        <div class="validation-card">
          <span class="metric-label">Expected calibration error</span>
          <strong>${notebookMetrics.creditEce.toFixed(3)}</strong>
          <div class="meter" aria-hidden="true">
            <div class="meter-fill" style="width:74%; background:#0c7f74;"></div>
          </div>
          <div class="meter-caption">
            <span>Loose</span>
            <span>Tight</span>
          </div>
          <p>Probabilities remain directionally believable rather than acting like a ranking score alone.</p>
        </div>
        <div class="validation-card">
          <span class="metric-label">False-positive reduction</span>
          <strong>${notebookMetrics.falsePositiveReduction.toFixed(0)}%</strong>
          <div class="meter" aria-hidden="true">
            <div class="meter-fill" style="width:100%; background:#c08d2f;"></div>
          </div>
          <div class="meter-caption">
            <span>None</span>
            <span>Maximum</span>
          </div>
          <p>Notebook result at matched recall versus a simple static fraud rule.</p>
        </div>
      </div>

      <div class="grid cols-2" style="margin-top: 1rem;">
        <div class="panel">
          <div class="panel-title">
            <div>
              <h3>Credit posterior means</h3>
              <p>Parameters used to score the applicant workbench.</p>
            </div>
          </div>
          <table class="param-table">
            <thead>
              <tr>
                <th>Parameter</th>
                <th>Mean</th>
                <th>SD</th>
              </tr>
            </thead>
            <tbody>
              ${parameterTableRow("Intercept", creditModel.intercept.mean, creditModel.intercept.sd)}
              ${creditModel.features.map((feature) => parameterTableRow(feature.label, feature.coefMean, feature.coefSd)).join("")}
            </tbody>
          </table>
        </div>

        <div class="panel">
          <div class="panel-title">
            <div>
              <h3>Fraud posterior means</h3>
              <p>Parameters used to score the session workbench.</p>
            </div>
          </div>
          <table class="param-table">
            <thead>
              <tr>
                <th>Parameter</th>
                <th>Mean</th>
                <th>SD</th>
              </tr>
            </thead>
            <tbody>
              ${parameterTableRow("Intercept", fraudModel.intercept.mean, fraudModel.intercept.sd)}
              ${fraudModel.features.map((feature) => parameterTableRow(feature.label, feature.coefMean, feature.coefSd)).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid cols-2" style="margin-top: 1rem;">
        <div class="panel">
          <div class="panel-title">
            <div>
              <h3>Runtime formulas</h3>
              <p>The prototype logic is lightweight but parameter-faithful.</p>
            </div>
          </div>
          <div class="formula-box">
            <strong>Credit</strong>
            <p><code>logit(default) = intercept + Σ(betaᵢ × zᵢ)</code></p>
            <p><code>score = 700 - 60 × logit(default)</code></p>
          </div>
          <div class="formula-box">
            <strong>Fraud</strong>
            <p><code>session logit = prior + Σ(evidenceₜ)</code></p>
            <p><code>posterior risk = sigmoid(session logit)</code></p>
          </div>
        </div>

        <div class="panel">
          <div class="panel-title">
            <div>
              <h3>Prototype boundary</h3>
              <p>What this proves now, and what would come next in production.</p>
            </div>
          </div>
          <ul class="checklist">
            <li><span class="check">✓</span><span>The app already demonstrates live scoring behavior from trained notebook parameters.</span></li>
            <li><span class="check">✓</span><span>The next step is replacing simulated baselines with real protected portfolio and transaction data.</span></li>
            <li><span class="check">✓</span><span>Threshold governance, fairness review, and analyst feedback would be the first production hardening layers.</span></li>
          </ul>
        </div>
      </div>
    </section>
  `;
}

function render() {
  const creditResult = computeCreditResult(state.creditScoredValues);
  const fraudRun = computeFraudSession(getFraudSession(state.fraudSessionId), state.fraudStep);
  const app = document.getElementById("app");

  app.innerHTML = `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="brand-block">
          <p class="eyebrow">Bayesian risk engine</p>
          <h1 class="brand-title">TrustShield AI</h1>
          <p class="brand-subtitle">
            Live scoring prototype powered by the trained notebook’s posterior parameters for credit risk and session-level fraud monitoring.
          </p>
        </div>

        <nav class="sidebar-nav" aria-label="Primary views">
          ${navItems.map((item) => `
            <button class="nav-btn ${state.screen === item.id ? "active" : ""}" data-screen="${item.id}">
              <div>
                <strong>${safeText(item.title)}</strong>
                <span>${safeText(item.detail)}</span>
              </div>
              <span class="nav-index">${safeText(item.index)}</span>
            </button>
          `).join("")}
        </nav>

        <div class="sidebar-footer">
          <div class="badge-row">
            <span class="badge dark">Posterior means loaded</span>
            <span class="badge dark">Simulated test data</span>
          </div>
          <p>
            Credit decisions show uncertainty. Fraud decisions show evidence accumulation.
          </p>
        </div>
      </aside>

      <main class="main">
        ${renderOverviewScreen(creditResult, fraudRun)}
        ${renderCreditScreen(creditResult)}
        ${renderFraudScreen(fraudRun)}
        ${renderQueueScreen()}
        ${renderValidationScreen()}
      </main>
    </div>
  `;
}

function stopFraudPlayback() {
  if (fraudPlaybackTimer !== null) {
    clearInterval(fraudPlaybackTimer);
    fraudPlaybackTimer = null;
  }
}

function startFraudPlayback() {
  stopFraudPlayback();
  const session = getFraudSession(state.fraudSessionId);

  if (state.fraudStep >= session.transactions.length) {
    state.fraudStep = 0;
  }

  fraudPlaybackTimer = window.setInterval(() => {
    if (state.fraudStep >= session.transactions.length) {
      stopFraudPlayback();
      return;
    }

    state.fraudStep += 1;
    state.lastFraudRunAt = nowStamp();
    render();

    if (state.fraudStep >= session.transactions.length) {
      stopFraudPlayback();
    }
  }, 850);
}

document.addEventListener("click", (event) => {
  const screenButton = event.target.closest("[data-screen]");
  if (screenButton) {
    stopFraudPlayback();
    state.screen = screenButton.dataset.screen;
    render();
    return;
  }

  const creditPresetButton = event.target.closest("[data-credit-preset]");
  if (creditPresetButton) {
    const preset = getCreditPreset(creditPresetButton.dataset.creditPreset);
    state.creditPresetId = preset.id;
    state.creditDraftValues = cloneObject(preset.values);
    state.creditScoredValues = cloneObject(preset.values);
    state.lastCreditRunAt = nowStamp();
    state.screen = "credit";
    render();
    return;
  }

  const creditActionButton = event.target.closest("[data-credit-action]");
  if (creditActionButton) {
    const action = creditActionButton.dataset.creditAction;

    if (action === "run") {
      state.creditScoredValues = cloneObject(state.creditDraftValues);
      state.lastCreditRunAt = nowStamp();
    }

    if (action === "reset") {
      state.creditDraftValues = cloneObject(getCreditPreset(state.creditPresetId).values);
    }

    render();
    return;
  }

  const fraudSessionButton = event.target.closest("[data-fraud-session]");
  if (fraudSessionButton) {
    stopFraudPlayback();
    state.fraudSessionId = fraudSessionButton.dataset.fraudSession;
    state.fraudStep = 0;
    state.lastFraudRunAt = nowStamp();
    state.screen = "fraud";
    render();
    return;
  }

  const fraudActionButton = event.target.closest("[data-fraud-action]");
  if (fraudActionButton) {
    const session = getFraudSession(state.fraudSessionId);
    const action = fraudActionButton.dataset.fraudAction;

    if (action === "reset") {
      stopFraudPlayback();
      state.fraudStep = 0;
      state.lastFraudRunAt = nowStamp();
      render();
      return;
    }

    if (action === "next") {
      stopFraudPlayback();
      state.fraudStep = clamp(state.fraudStep + 1, 0, session.transactions.length);
      state.lastFraudRunAt = nowStamp();
      render();
      return;
    }

    if (action === "play") {
      startFraudPlayback();
      return;
    }
  }
});

document.addEventListener("input", (event) => {
  const creditInput = event.target.closest("[data-credit-input]");
  if (!creditInput) {
    return;
  }

  const key = creditInput.dataset.creditInput;
  const value = Number(creditInput.value);
  state.creditDraftValues[key] = value;

  const displayNode = creditInput
    .closest(".control")
    ?.querySelector(`[data-credit-display="${key}"]`);

  if (displayNode) {
    displayNode.textContent = formatCreditField(key, value);
  }
});

document.addEventListener("change", (event) => {
  if (event.target.closest("[data-credit-input]")) {
    render();
  }
});

window.addEventListener("beforeunload", () => {
  stopFraudPlayback();
});

render();
