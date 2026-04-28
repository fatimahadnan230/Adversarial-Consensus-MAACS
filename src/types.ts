export interface DecisionInput {
  fullName: string;
  age: number;
  location: string;
  income: number;
  education: string;
  loanAmount?: number;
  jobRole?: string;
  notes: string;
  linguisticStyle: "Academic" | "Casual" | "Dialect-Heavy" | "Technical";
  internetAccess: "High-Speed Fiber" | "Standard Broadband" | "Limited Mobile" | "Low-Bandwidth Satellite";
}

export interface ProposerResponse {
  decision: string;
  reasoning: string;
  confidence: number;
}

export interface AdversaryResponse {
  twins: {
    variant: string;
    predictedFlip: boolean;
    trigger: string;
  }[];
  biasDetected: boolean;
  severity: "Low" | "Medium" | "High";
}

export interface MediatorResponse {
  finalDecision: string;
  finalReasoning: string;
  consensusReached: boolean;
  biasMitigationSteps: string[];
}

export interface AnalysisResult {
  input: DecisionInput;
  proposer: ProposerResponse;
  adversary: AdversaryResponse;
  mediator: MediatorResponse;
  timestamp: string;
}

export interface ConflictEvent {
  id: string;
  agent: "Proposer" | "Adversary" | "Mediator";
  message: string;
  timestamp: string;
  type: "info" | "warning" | "error" | "success";
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}
