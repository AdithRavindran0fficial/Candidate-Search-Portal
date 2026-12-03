using Candidate_Search_Portal.Common;
using Candidate_Search_Portal.Common.Exceptions;
using Candidate_Search_Portal.DTO.CandidateDTO;
using Candidate_Search_Portal.Repository.CandidateRepo;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;
using System.Globalization;

namespace Candidate_Search_Portal.Services.CandidateService
{
    public class GetCandidateService : IGetCandidateService
    {
        private readonly ICandidateRepo _candidateRepo;

        public GetCandidateService(ICandidateRepo candidateRepo)
        {
            _candidateRepo = candidateRepo;
        }
      public async Task<ApiResponse<CandidateRespdto>> GetCandidateAsync(string search, int currentPage, int perPage, int userId, string gender, int minAge, int maxAge, string location, string? education, DateTime? createdFrom, DateTime? createdTo, DateTime? lastLoginFrom, DateTime? lastLoginTo,string? sortBy,string? sortOrder)
       {
            if (currentPage < 1)
            {
                throw new BadRequestException("Page must be at least 1.");

            }
            if (perPage < 1 || perPage > 100)
            {
                throw new BadRequestException(
                    "Page size must be between 1 and 100.");

            }
                
            if (minAge > 0 && maxAge > 0 && minAge > maxAge)
            {
                throw new BadRequestException(
                     "Minimum age cannot exceed maximum age.");
            }
            string[]? educations = null;

            if (!string.IsNullOrWhiteSpace(education))
            {
                educations = education
                    .Split(',', StringSplitOptions.RemoveEmptyEntries)
                    .Select(e => e.Trim())
                    .Where(e => !string.IsNullOrWhiteSpace(e))
                    .Distinct(StringComparer.OrdinalIgnoreCase)
                    .ToArray();
            }
            if (createdFrom.HasValue && createdTo.HasValue &&
    createdFrom.Value.Date > createdTo.Value.Date)
            {
                throw new BadRequestException(
                    "Created from date cannot be later than created to date.");
            }

            if (lastLoginFrom.HasValue && lastLoginTo.HasValue &&
                lastLoginFrom.Value.Date > lastLoginTo.Value.Date)
            {
                throw new BadRequestException(
                    "Last login from date cannot be later than last login to date.");
            }


            var allowedSortFields = new[]
                    {
                        "createdAt",
                        "lastLoginAt",
                        "age"
                    };
            sortBy = string.IsNullOrWhiteSpace(sortBy)
                        ? "createdAt"
                        : sortBy.Trim();

            sortOrder = string.IsNullOrWhiteSpace(sortOrder)
                            ? "desc"
                            : sortOrder.Trim().ToLowerInvariant();

            if (!allowedSortFields.Contains(
                    sortBy,
                    StringComparer.OrdinalIgnoreCase))
            {
                throw new BadRequestException("Invalid sortBy field.");
            }

            if (sortOrder != "asc" && sortOrder != "desc")
            {
                throw new BadRequestException(
                    "sortOrder must be asc or desc.");
            }

            var data =  await _candidateRepo.GetCandidateAsync(
                search,
                currentPage,
                perPage,
                userId,
                gender,
                minAge,
                maxAge,
                location,
                educations,createdFrom,createdTo,lastLoginFrom,lastLoginTo,sortBy,sortOrder
            );
            return ApiResponse<CandidateRespdto>.SuccessResponse(data, "Success");



        }

    }
}
