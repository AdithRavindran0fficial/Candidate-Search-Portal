import api from "./api";
import type { ApiResponse } from "../types/auth";
import type { CandidateSearchData, CandidateSearchParams } from "../types/candidate";

export const searchCandidates = async (filters: CandidateSearchParams = {}) => {
  const {
    currentPage = 1,
    perPage = 10,
    sortBy = "createdAt",
    sortOrder = "desc",
    ...optionalFilters
  } = filters;

  const params: Record<string, string | number> = {
    currentPage,
    perPage,
    sortBy,
    sortOrder,
  };

  for (const [key, value] of Object.entries(optionalFilters)) {
    if (value === undefined || value === null) continue;
    if (typeof value === "string" && value.trim() === "") continue;
    params[key] = typeof value === "string" ? value.trim() : value;
  }

  const response = await api.get<ApiResponse<CandidateSearchData>>(
    "/Candidate/search",
    { params }
  );

  return response.data;
};
