using Candidate_Search_Portal.Common;
using Candidate_Search_Portal.DTO;

namespace Candidate_Search_Portal.Services.AuthService.cs
{
    public interface ILoginService
    {
        Task<ApiResponse<LoginResponse>>LoginAsync(LoginRequest request);
    }
}
