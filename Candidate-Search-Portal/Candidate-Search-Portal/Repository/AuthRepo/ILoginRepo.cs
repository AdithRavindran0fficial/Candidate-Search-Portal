using Candidate_Search_Portal.Models;

namespace Candidate_Search_Portal.Repository.AuthRepo
{
    public interface ILoginRepo
    {
        Task UpdateLastLoginAsync(User user);
        Task<User> GetUser(string Email);
    }
}
