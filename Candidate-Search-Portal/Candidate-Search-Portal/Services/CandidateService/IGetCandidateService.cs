using Candidate_Search_Portal.Common;
using Candidate_Search_Portal.DTO.CandidateDTO;

namespace Candidate_Search_Portal.Services.CandidateService
{
    public interface IGetCandidateService
    {
        Task<ApiResponse<CandidateRespdto>> GetCandidateAsync(string search, int currentPage, int perPage, int userId, string gender, int minAge, int maxAge, string location, string? education, DateTime? createdFrom, DateTime? createdTo, DateTime? lastLoginFrom, DateTime? lastLoginTo, string? sortBy, string? sortOrder);
    }
}
