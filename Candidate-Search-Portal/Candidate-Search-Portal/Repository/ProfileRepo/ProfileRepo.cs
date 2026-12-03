using Candidate_Search_Portal.Context;
using Candidate_Search_Portal.Models;
using Microsoft.EntityFrameworkCore;

namespace Candidate_Search_Portal.Repository.ProfileRepo
{
    public class ProfileRepo : IProfileRepo
    {
        private readonly AppDbContext _context;

        public ProfileRepo(AppDbContext context)
        {
            _context = context;
        }

        public async Task<Candidate> CreateProfileAsync(Candidate candidate)
        {
            await _context.Candidates.AddAsync(candidate);
            await _context.SaveChangesAsync();

            return candidate;
        }

        public async Task<Candidate?> GetProfileByUserIdAsync(int userId)
        {
            return await _context.Candidates
                .FirstOrDefaultAsync(c => c.UserId == userId);
        }
    }
}