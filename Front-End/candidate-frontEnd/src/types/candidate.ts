export interface Candidate {
  candidateId: number;
  name: string;
  address: string;
  location: string;
  dob: string;
  gender: string;
  education: string;
  createdAt: string;
  lastLogin: string;
}

export interface CandidateSearchData {
  perPage: number;
  totalPage: number;
  currentPage: number;
  candidates: Candidate[];
}

export type CandidateSortOrder = "asc" | "desc";

export interface CandidateSearchParams {
  search?: string;
  currentPage?: number;
  perPage?: number;
  minAge?: number;
  maxAge?: number;
  gender?: string;
  location?: string;
  education?: string;
  createdFrom?: string;
  createdTo?: string;
  lastLoginFrom?: string;
  lastLoginTo?: string;
  sortBy?: string;
  sortOrder?: CandidateSortOrder;
}
