using Candidate_Search_Portal.DTO.CandidateDTO;
using Candidate_Search_Portal.Models;

namespace Candidate_Search_Portal.Repository.CandidateRepo
{
    public interface ICandidateRepo
    {
        Task<CandidateRespdto> GetCandidateAsync(string search, int currentPage, int perPage, int userId, string Gender, int minAge, int maxAge, string location, string[]? education, DateTime? createdFrom,DateTime? createdTo,DateTime? lastLoginFrom,DateTime? lastLoginTo, string sortBy,string sortOrder);
    }
}
