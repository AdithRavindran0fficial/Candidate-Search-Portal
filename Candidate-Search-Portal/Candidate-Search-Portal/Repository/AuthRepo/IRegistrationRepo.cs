using Candidate_Search_Portal.Models;

namespace Candidate_Search_Portal.Repository.AuthRepo
{
    public interface IRegistrationRepo
    {
        Task<User> RegisterAsync(User user);
        Task<User> GetUsersByEmail(string email);
    }
}
