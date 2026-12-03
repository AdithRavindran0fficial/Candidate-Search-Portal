using Candidate_Search_Portal.Models;

namespace Candidate_Search_Portal.Repository.ProfileRepo
{
    public interface IProfileRepo
    {
        Task<Candidate> CreateProfileAsync(Candidate candidate);

        Task<Candidate?> GetProfileByUserIdAsync(int userId);
    }
}
