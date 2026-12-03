using Candidate_Search_Portal.Models;

namespace Candidate_Search_Portal.Services.AuthService.cs
{
    public interface IJwtTokenGenerator
    {
        string GenerateToken(User user);
    }
}
