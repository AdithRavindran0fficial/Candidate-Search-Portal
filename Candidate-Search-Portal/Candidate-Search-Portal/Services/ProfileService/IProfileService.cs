using Candidate_Search_Portal.Common;
using Candidate_Search_Portal.DTO.profile;

namespace Candidate_Search_Portal.Services.ProfileService
{
    public interface IProfileService
    {
        Task<ApiResponse<object>> CreateProfileAsync(
            int userId,
            CreateProfileRequest request);

        Task<ApiResponse<object>> GetProfileAsync(int userId);
    }
}
