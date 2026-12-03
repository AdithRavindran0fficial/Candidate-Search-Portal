using Candidate_Search_Portal.Context;
using Candidate_Search_Portal.Models;
using Microsoft.EntityFrameworkCore;

namespace Candidate_Search_Portal.Repository.AuthRepo
{
    public class RegistrationRepo :IRegistrationRepo
    {
        private readonly AppDbContext dbcontext;
        public RegistrationRepo(AppDbContext _context)
        {
            dbcontext = _context;
                
        }

        public async Task<User?> GetUsersByEmail(string Email)
        {
            return await dbcontext.Users.FirstOrDefaultAsync(u=>u.Email==Email);
        }

        public async Task<User> RegisterAsync(User user)
        {
            await dbcontext.Users.AddAsync(user);
            await dbcontext.SaveChangesAsync();
            return user;
        }
    }
}
