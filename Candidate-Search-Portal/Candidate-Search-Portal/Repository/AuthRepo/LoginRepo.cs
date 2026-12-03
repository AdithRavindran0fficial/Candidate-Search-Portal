using Candidate_Search_Portal.Context;
using Candidate_Search_Portal.Models;
using Microsoft.EntityFrameworkCore;

namespace Candidate_Search_Portal.Repository.AuthRepo
{
    public class LoginRepo : ILoginRepo
    {
        private readonly AppDbContext _context;
        public LoginRepo(AppDbContext context)
        {
            _context = context;
        }
        public async Task<User?> GetUser(string Email)
        {
            return await _context.Users.FirstOrDefaultAsync(u => u.Email == Email);
        }

        public async Task UpdateLastLoginAsync(User user)
        {
            var candidate = await _context.Candidates.FirstOrDefaultAsync(u => u.UserId == user.UserId);
            if (candidate == null) return;
            candidate.LastLogin = DateTime.UtcNow;
            await _context.SaveChangesAsync();
        }
    }
}
