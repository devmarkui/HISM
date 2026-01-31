/**
 * AI & AUTOMATION SERVICE (Safe Zones)
 * Implements AI-powered features for operational efficiency
 * Note: All AI features are assistive - final decisions remain with clinicians
 */

import type {
  Encounter,
  Order,
  Visit,
  Appointment,
  StockItem,
  StockTransaction,
  Patient,
} from '../types/core-entities';

// ==================== CLINICAL NOTE SUMMARIZATION ====================

export interface ClinicalSummary {
  patientId: string;
  visitId: string;
  generatedAt: string;
  
  // Summary sections
  chiefComplaint: string;
  keyFindings: string[];
  vitalsSummary: string;
  diagnosisSummary: string;
  treatmentPlan: string[];
  
  // Orders summary
  investigationsOrdered: string[];
  medicationsPrescribed: string[];
  
  // Follow-up
  followUpRequired: boolean;
  followUpDate?: string;
  
  // Meta
  confidence: number; // 0-1
  reviewRequired: boolean;
  generatedBy: 'AI';
}

export class ClinicalNoteSummarizer {
  
  /**
   * Summarize encounter for quick review
   * Use case: Doctor wants quick summary of patient's last visit
   */
  static summarizeEncounter(encounter: Encounter, orders: Order[]): ClinicalSummary {
    
    // Extract key findings from examination
    const keyFindings = this.extractKeyFindings(
      encounter.generalExamination,
      encounter.systemicExamination
    );
    
    // Summarize vitals
    const vitalsSummary = this.summarizeVitals(encounter.vitals);
    
    // Group orders
    const investigations = orders
      .filter(o => ['Laboratory', 'Radiology'].includes(o.type))
      .map(o => o.serviceName);
    
    const medications = orders
      .filter(o => o.type === 'Pharmacy')
      .map(o => `${o.serviceName} - ${o.clinicalNotes}`);
    
    // Treatment plan
    const treatmentPlan: string[] = [];
    if (encounter.advice) {
      treatmentPlan.push(...encounter.advice.split('\n').filter(l => l.trim()));
    }
    if (medications.length > 0) {
      treatmentPlan.push(`Medications: ${medications.length} prescribed`);
    }
    if (investigations.length > 0) {
      treatmentPlan.push(`Investigations: ${investigations.length} ordered`);
    }
    
    return {
      patientId: encounter.patientId,
      visitId: encounter.visitId,
      generatedAt: new Date().toISOString(),
      
      chiefComplaint: encounter.chiefComplaint,
      keyFindings,
      vitalsSummary,
      diagnosisSummary: encounter.finalDiagnosis || encounter.provisionalDiagnosis || 'Diagnosis pending',
      treatmentPlan,
      
      investigationsOrdered: investigations,
      medicationsPrescribed: medications,
      
      followUpRequired: !!encounter.followUpDate,
      followUpDate: encounter.followUpDate,
      
      confidence: 0.9,
      reviewRequired: false,
      generatedBy: 'AI',
    };
  }
  
  /**
   * Extract key findings from clinical notes
   */
  private static extractKeyFindings(
    generalExam?: string,
    systemicExam?: string
  ): string[] {
    
    const findings: string[] = [];
    
    // Keywords that indicate important findings
    const keywords = [
      'abnormal', 'tenderness', 'swelling', 'redness', 'discharge',
      'murmur', 'wheeze', 'rales', 'edema', 'mass', 'enlarged',
      'pain', 'deformity', 'weakness', 'decreased', 'increased'
    ];
    
    const allText = `${generalExam || ''} ${systemicExam || ''}`.toLowerCase();
    
    keywords.forEach(keyword => {
      if (allText.includes(keyword)) {
        // Extract sentence containing keyword
        const sentences = allText.split(/[.!?]/);
        const relevantSentence = sentences.find(s => s.includes(keyword));
        if (relevantSentence && relevantSentence.trim().length > 10) {
          findings.push(relevantSentence.trim());
        }
      }
    });
    
    return findings.slice(0, 5); // Top 5 findings
  }
  
  /**
   * Summarize vitals in human-readable format
   */
  private static summarizeVitals(vitals?: Encounter['vitals']): string {
    
    if (!vitals) return 'Vitals not recorded';
    
    const parts: string[] = [];
    
    if (vitals.bloodPressure) {
      parts.push(`BP: ${vitals.bloodPressure.systolic}/${vitals.bloodPressure.diastolic} mmHg`);
    }
    
    if (vitals.pulse) {
      parts.push(`Pulse: ${vitals.pulse} bpm`);
    }
    
    if (vitals.temperature) {
      parts.push(`Temp: ${vitals.temperature}°F`);
    }
    
    if (vitals.oxygenSaturation) {
      parts.push(`SpO2: ${vitals.oxygenSaturation}%`);
    }
    
    if (vitals.weight && vitals.height) {
      parts.push(`BMI: ${vitals.bmi?.toFixed(1) || 'N/A'}`);
    }
    
    return parts.join(', ');
  }
  
  /**
   * Generate discharge summary
   */
  static generateDischargeSummary(
    patient: Patient,
    encounters: Encounter[],
    allOrders: Order[],
    admissionDuration: number
  ): string {
    
    const summary = [];
    
    summary.push(`DISCHARGE SUMMARY`);
    summary.push(`Patient: ${patient.firstName} ${patient.lastName} (${patient.uhid})`);
    summary.push(`Age/Gender: ${patient.age} years / ${patient.gender}`);
    summary.push(`Admission Duration: ${admissionDuration} days`);
    summary.push('');
    
    // Admission diagnosis
    summary.push(`ADMISSION DIAGNOSIS: ${encounters[0]?.provisionalDiagnosis || 'N/A'}`);
    summary.push('');
    
    // Clinical course
    summary.push(`CLINICAL COURSE:`);
    encounters.forEach((enc, idx) => {
      summary.push(`Day ${idx + 1}: ${enc.chiefComplaint || 'Continued care'}`);
    });
    summary.push('');
    
    // Investigations
    const investigations = allOrders.filter(o => 
      ['Laboratory', 'Radiology'].includes(o.type) && o.status === 'Verified'
    );
    summary.push(`INVESTIGATIONS PERFORMED: ${investigations.length}`);
    investigations.forEach(inv => {
      summary.push(`- ${inv.serviceName}`);
    });
    summary.push('');
    
    // Discharge diagnosis
    const lastEncounter = encounters[encounters.length - 1];
    summary.push(`DISCHARGE DIAGNOSIS: ${lastEncounter?.finalDiagnosis || lastEncounter?.provisionalDiagnosis || 'N/A'}`);
    summary.push('');
    
    // Discharge medications
    const medications = allOrders.filter(o => o.type === 'Pharmacy');
    summary.push(`DISCHARGE MEDICATIONS:`);
    medications.forEach(med => {
      summary.push(`- ${med.serviceName}: ${med.clinicalNotes || 'As prescribed'}`);
    });
    summary.push('');
    
    // Follow-up
    summary.push(`FOLLOW-UP: ${lastEncounter?.followUpDate ? `Scheduled for ${lastEncounter.followUpDate}` : 'As needed'}`);
    
    return summary.join('\n');
  }
}

// ==================== QUEUE PREDICTION ====================

export interface QueuePrediction {
  departmentId: string;
  date: string;
  predictions: {
    hour: number; // 0-23
    expectedPatients: number;
    confidence: number;
  }[];
  
  peakHours: number[];
  recommendedStaffing: {
    doctors: number;
    nurses: number;
    receptionists: number;
  };
  
  generatedAt: string;
}

export class QueuePredictor {
  
  /**
   * Predict patient queue for tomorrow
   * Uses historical data to forecast busy hours
   */
  static predictTomorrowQueue(
    departmentId: string,
    historicalVisits: Visit[],
    historicalAppointments: Appointment[]
  ): QueuePrediction {
    
    // Analyze historical patterns
    const hourlyDistribution = this.analyzeHourlyPattern(historicalVisits);
    const appointmentLoad = this.predictAppointmentLoad(historicalAppointments);
    
    // Predict for each hour
    const predictions = [];
    for (let hour = 9; hour <= 18; hour++) {
      const historical = hourlyDistribution.get(hour) || 0;
      const scheduled = appointmentLoad.get(hour) || 0;
      const walkInEstimate = historical * 0.3; // 30% walk-ins
      
      predictions.push({
        hour,
        expectedPatients: Math.round(scheduled + walkInEstimate),
        confidence: scheduled > 0 ? 0.85 : 0.65,
      });
    }
    
    // Identify peak hours
    const peakHours = predictions
      .filter(p => p.expectedPatients > 10)
      .map(p => p.hour);
    
    // Staffing recommendation
    const totalExpected = predictions.reduce((sum, p) => sum + p.expectedPatients, 0);
    const recommendedStaffing = {
      doctors: Math.ceil(totalExpected / 30), // 1 doctor per 30 patients
      nurses: Math.ceil(totalExpected / 40),
      receptionists: Math.max(2, Math.ceil(totalExpected / 60)),
    };
    
    return {
      departmentId,
      date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      predictions,
      peakHours,
      recommendedStaffing,
      generatedAt: new Date().toISOString(),
    };
  }
  
  /**
   * Analyze hourly pattern from historical data
   */
  private static analyzeHourlyPattern(visits: Visit[]): Map<number, number> {
    
    const hourlyCount = new Map<number, number>();
    
    visits.forEach(visit => {
      const hour = new Date(visit.visitDate).getHours();
      hourlyCount.set(hour, (hourlyCount.get(hour) || 0) + 1);
    });
    
    // Average over days
    const daysCount = new Set(visits.map(v => v.visitDate.split('T')[0])).size;
    hourlyCount.forEach((count, hour) => {
      hourlyCount.set(hour, Math.round(count / daysCount));
    });
    
    return hourlyCount;
  }
  
  /**
   * Predict appointment load from scheduled appointments
   */
  private static predictAppointmentLoad(appointments: Appointment[]): Map<number, number> {
    
    const hourlyCount = new Map<number, number>();
    
    appointments
      .filter(apt => apt.status === 'Scheduled' || apt.status === 'Confirmed')
      .forEach(apt => {
        const hour = parseInt(apt.appointmentTime.split(':')[0]);
        hourlyCount.set(hour, (hourlyCount.get(hour) || 0) + 1);
      });
    
    return hourlyCount;
  }
  
  /**
   * Real-time wait time prediction
   */
  static predictWaitTime(
    currentQueueLength: number,
    averageConsultationTime: number = 15
  ): {
    estimatedWaitMinutes: number;
    confidence: number;
    message: string;
  } {
    
    const waitMinutes = currentQueueLength * averageConsultationTime;
    
    let confidence = 0.8;
    if (currentQueueLength > 20) confidence = 0.6; // Less predictable with long queues
    
    const hours = Math.floor(waitMinutes / 60);
    const minutes = waitMinutes % 60;
    
    let message = '';
    if (hours > 0) {
      message = `Approximately ${hours} hour${hours > 1 ? 's' : ''} ${minutes} minutes`;
    } else {
      message = `Approximately ${minutes} minutes`;
    }
    
    return {
      estimatedWaitMinutes: waitMinutes,
      confidence,
      message,
    };
  }
}

// ==================== RISK TREND DETECTION ====================

export interface RiskTrend {
  type: 'Patient Deterioration' | 'Readmission Risk' | 'Complication Risk' | 'Medication Adherence';
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  patientId?: string;
  description: string;
  indicators: string[];
  recommendedActions: string[];
  confidence: number;
  detectedAt: string;
}

export class RiskTrendDetector {
  
  /**
   * Detect patient deterioration from vitals trend
   */
  static detectDeteriorationRisk(
    vitalHistory: {
      timestamp: string;
      bloodPressure?: { systolic: number; diastolic: number };
      pulse?: number;
      temperature?: number;
      oxygenSaturation?: number;
    }[]
  ): RiskTrend | null {
    
    if (vitalHistory.length < 3) return null;
    
    const indicators: string[] = [];
    let severity: 'Low' | 'Medium' | 'High' | 'Critical' = 'Low';
    
    // Check BP trend (declining)
    const bpTrend = vitalHistory
      .filter(v => v.bloodPressure)
      .map(v => v.bloodPressure!.systolic);
    
    if (bpTrend.length >= 3) {
      const isDecreasing = bpTrend[0] > bpTrend[1] && bpTrend[1] > bpTrend[2];
      const avgDrop = (bpTrend[0] - bpTrend[2]) / 2;
      
      if (isDecreasing && avgDrop > 15) {
        indicators.push(`Blood pressure declining (${bpTrend[0]} → ${bpTrend[2]} mmHg)`);
        severity = 'High';
      }
    }
    
    // Check SpO2 trend
    const spo2Trend = vitalHistory
      .filter(v => v.oxygenSaturation)
      .map(v => v.oxygenSaturation!);
    
    if (spo2Trend.length >= 3) {
      const isDecreasing = spo2Trend[0] > spo2Trend[1] && spo2Trend[1] > spo2Trend[2];
      const latest = spo2Trend[spo2Trend.length - 1];
      
      if (isDecreasing || latest < 92) {
        indicators.push(`Oxygen saturation concerning (${latest}%)`);
        severity = latest < 90 ? 'Critical' : 'High';
      }
    }
    
    // Check pulse trend (increasing tachycardia)
    const pulseTrend = vitalHistory
      .filter(v => v.pulse)
      .map(v => v.pulse!);
    
    if (pulseTrend.length >= 3) {
      const isIncreasing = pulseTrend[0] < pulseTrend[1] && pulseTrend[1] < pulseTrend[2];
      const latest = pulseTrend[pulseTrend.length - 1];
      
      if (isIncreasing && latest > 110) {
        indicators.push(`Heart rate increasing (${pulseTrend[0]} → ${latest} bpm)`);
        severity = 'Medium';
      }
    }
    
    if (indicators.length === 0) return null;
    
    return {
      type: 'Patient Deterioration',
      severity,
      description: 'Patient showing signs of clinical deterioration based on vital signs trend',
      indicators,
      recommendedActions: [
        'Notify doctor immediately',
        'Increase monitoring frequency',
        'Check recent lab results',
        'Consider ICU transfer if continues to worsen',
      ],
      confidence: 0.75,
      detectedAt: new Date().toISOString(),
    };
  }
  
  /**
   * Detect readmission risk
   */
  static detectReadmissionRisk(
    patient: Patient,
    recentAdmissions: number,
    chronicConditions: string[],
    age: number
  ): RiskTrend | null {
    
    const indicators: string[] = [];
    let score = 0;
    
    // Multiple recent admissions
    if (recentAdmissions >= 2) {
      indicators.push(`${recentAdmissions} admissions in last 6 months`);
      score += 3;
    }
    
    // Multiple chronic conditions
    if (chronicConditions.length >= 3) {
      indicators.push(`${chronicConditions.length} chronic conditions`);
      score += 2;
    }
    
    // Age factor
    if (age > 70) {
      indicators.push(`Age ${age} years (high-risk group)`);
      score += 1;
    }
    
    // No indicators = no risk
    if (score === 0) return null;
    
    let severity: 'Low' | 'Medium' | 'High' | 'Critical' = 'Low';
    if (score >= 5) severity = 'High';
    else if (score >= 3) severity = 'Medium';
    
    return {
      type: 'Readmission Risk',
      severity,
      patientId: patient.id,
      description: 'Patient at elevated risk for readmission within 30 days',
      indicators,
      recommendedActions: [
        'Schedule early follow-up visit',
        'Ensure medication adherence counseling',
        'Provide detailed discharge instructions',
        'Consider home health care referral',
      ],
      confidence: 0.70,
      detectedAt: new Date().toISOString(),
    };
  }
  
  /**
   * Detect surgical complication risk
   */
  static detectSurgicalComplicationRisk(
    patient: Patient,
    surgeryType: string,
    comorbidities: string[]
  ): RiskTrend | null {
    
    const indicators: string[] = [];
    let score = 0;
    
    // High-risk surgeries
    const highRiskSurgeries = ['cardiac', 'neuro', 'major vascular'];
    if (highRiskSurgeries.some(risk => surgeryType.toLowerCase().includes(risk))) {
      indicators.push(`High-risk surgery type: ${surgeryType}`);
      score += 2;
    }
    
    // Age
    if (patient.age > 65) {
      indicators.push(`Advanced age: ${patient.age} years`);
      score += 1;
    }
    
    // Comorbidities
    const riskConditions = ['diabetes', 'heart', 'kidney', 'copd'];
    const hasRiskConditions = comorbidities.filter(c => 
      riskConditions.some(risk => c.toLowerCase().includes(risk))
    );
    
    if (hasRiskConditions.length > 0) {
      indicators.push(`Comorbidities: ${hasRiskConditions.join(', ')}`);
      score += hasRiskConditions.length;
    }
    
    if (score === 0) return null;
    
    let severity: 'Low' | 'Medium' | 'High' | 'Critical' = 'Low';
    if (score >= 4) severity = 'High';
    else if (score >= 2) severity = 'Medium';
    
    return {
      type: 'Complication Risk',
      severity,
      patientId: patient.id,
      description: 'Elevated risk for post-surgical complications',
      indicators,
      recommendedActions: [
        'Enhanced post-operative monitoring',
        'Consider ICU bed post-surgery',
        'Optimize comorbidity management pre-op',
        'Anesthesia team to be briefed on risk factors',
      ],
      confidence: 0.68,
      detectedAt: new Date().toISOString(),
    };
  }
}

// ==================== STOCK FORECASTING ====================

export interface StockForecast {
  itemId: string;
  itemName: string;
  currentStock: number;
  
  forecast: {
    days: number;
    expectedConsumption: number;
    predictedStockOut: string | null; // Date when stock will run out
  };
  
  recommendation: {
    action: 'Reorder Now' | 'Reorder Soon' | 'Stock Adequate' | 'Overstocked';
    quantity?: number;
    urgency: 'Low' | 'Medium' | 'High' | 'Critical';
    reason: string;
  };
  
  confidence: number;
  generatedAt: string;
}

export class StockForecaster {
  
  /**
   * Forecast stock requirements based on historical consumption
   */
  static forecastStockRequirement(
    item: StockItem,
    historicalTransactions: StockTransaction[],
    forecastDays: number = 30
  ): StockForecast {
    
    // Calculate average daily consumption
    const dispensTransactions = historicalTransactions
      .filter(t => t.type === 'Dispense' && t.stockItemId === item.id);
    
    const totalDays = this.getDaysBetween(
      dispensTransactions[0]?.performedAt,
      dispensTransactions[dispensTransactions.length - 1]?.performedAt
    ) || 30;
    
    const totalConsumed = dispensTransactions.reduce((sum, t) => sum + t.quantity, 0);
    const avgDailyConsumption = totalConsumed / totalDays;
    
    // Forecast
    const expectedConsumption = Math.round(avgDailyConsumption * forecastDays);
    const daysUntilStockOut = item.currentStock / avgDailyConsumption;
    
    // Recommendation
    let action: 'Reorder Now' | 'Reorder Soon' | 'Stock Adequate' | 'Overstocked' = 'Stock Adequate';
    let urgency: 'Low' | 'Medium' | 'High' | 'Critical' = 'Low';
    let reason = '';
    let reorderQuantity: number | undefined = undefined;
    
    if (item.currentStock <= item.reorderLevel) {
      action = 'Reorder Now';
      urgency = 'Critical';
      reason = `Stock at reorder level (${item.currentStock} units remaining)`;
      reorderQuantity = Math.max(expectedConsumption, item.maxStockLevel || expectedConsumption * 2);
    } else if (daysUntilStockOut <= 7) {
      action = 'Reorder Soon';
      urgency = 'High';
      reason = `Stock will run out in ${Math.floor(daysUntilStockOut)} days`;
      reorderQuantity = expectedConsumption;
    } else if (daysUntilStockOut <= 14) {
      action = 'Reorder Soon';
      urgency = 'Medium';
      reason = `Stock adequate for ${Math.floor(daysUntilStockOut)} days`;
    } else if (item.maxStockLevel && item.currentStock > item.maxStockLevel) {
      action = 'Overstocked';
      urgency = 'Low';
      reason = `Stock exceeds maximum level (${item.currentStock} / ${item.maxStockLevel})`;
    } else {
      action = 'Stock Adequate';
      urgency = 'Low';
      reason = `Stock sufficient for ${Math.floor(daysUntilStockOut)} days`;
    }
    
    return {
      itemId: item.id,
      itemName: item.name,
      currentStock: item.currentStock,
      
      forecast: {
        days: forecastDays,
        expectedConsumption,
        predictedStockOut: daysUntilStockOut > 0 && daysUntilStockOut < 365
          ? new Date(Date.now() + daysUntilStockOut * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
          : null,
      },
      
      recommendation: {
        action,
        quantity: reorderQuantity,
        urgency,
        reason,
      },
      
      confidence: dispensTransactions.length >= 30 ? 0.85 : 0.65,
      generatedAt: new Date().toISOString(),
    };
  }
  
  /**
   * Batch forecast for all critical items
   */
  static forecastCriticalItems(
    items: StockItem[],
    allTransactions: StockTransaction[]
  ): StockForecast[] {
    
    return items
      .map(item => {
        const itemTransactions = allTransactions.filter(t => t.stockItemId === item.id);
        return this.forecastStockRequirement(item, itemTransactions);
      })
      .filter(forecast => forecast.recommendation.urgency !== 'Low')
      .sort((a, b) => {
        const urgencyOrder = { 'Critical': 0, 'High': 1, 'Medium': 2, 'Low': 3 };
        return urgencyOrder[a.recommendation.urgency] - urgencyOrder[b.recommendation.urgency];
      });
  }
  
  /**
   * Helper: Get days between two dates
   */
  private static getDaysBetween(date1?: string, date2?: string): number {
    if (!date1 || !date2) return 0;
    
    const d1 = new Date(date1).getTime();
    const d2 = new Date(date2).getTime();
    
    return Math.abs(d2 - d1) / (1000 * 60 * 60 * 24);
  }
  
  /**
   * Detect seasonal patterns in consumption
   */
  static detectSeasonalPattern(
    transactions: StockTransaction[]
  ): {
    hasPattern: boolean;
    peakMonths?: number[];
    lowMonths?: number[];
    description: string;
  } {
    
    // Group by month
    const monthlyConsumption = new Map<number, number>();
    
    transactions
      .filter(t => t.type === 'Dispense')
      .forEach(t => {
        const month = new Date(t.performedAt).getMonth();
        monthlyConsumption.set(month, (monthlyConsumption.get(month) || 0) + t.quantity);
      });
    
    if (monthlyConsumption.size < 6) {
      return {
        hasPattern: false,
        description: 'Insufficient data for seasonal analysis',
      };
    }
    
    // Calculate average and identify peaks/lows
    const consumptionArray = Array.from(monthlyConsumption.entries());
    const avgConsumption = consumptionArray.reduce((sum, [, qty]) => sum + qty, 0) / consumptionArray.length;
    
    const peakMonths = consumptionArray
      .filter(([, qty]) => qty > avgConsumption * 1.3)
      .map(([month]) => month);
    
    const lowMonths = consumptionArray
      .filter(([, qty]) => qty < avgConsumption * 0.7)
      .map(([month]) => month);
    
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    if (peakMonths.length > 0 || lowMonths.length > 0) {
      let description = '';
      if (peakMonths.length > 0) {
        description += `Peak consumption in: ${peakMonths.map(m => monthNames[m]).join(', ')}. `;
      }
      if (lowMonths.length > 0) {
        description += `Low consumption in: ${lowMonths.map(m => monthNames[m]).join(', ')}.`;
      }
      
      return {
        hasPattern: true,
        peakMonths,
        lowMonths,
        description,
      };
    }
    
    return {
      hasPattern: false,
      description: 'No significant seasonal pattern detected',
    };
  }
}
