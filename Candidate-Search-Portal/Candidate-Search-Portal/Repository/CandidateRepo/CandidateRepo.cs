using Candidate_Search_Portal.Context;
using Candidate_Search_Portal.DTO.CandidateDTO;
using Candidate_Search_Portal.Models;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;

namespace Candidate_Search_Portal.Repository.CandidateRepo
{
    public class CandidateRepo : ICandidateRepo
    {
        private readonly AppDbContext appDbContext;
        public CandidateRepo(AppDbContext appDb)
        {
            appDbContext = appDb;
        }
       public async Task<CandidateRespdto> GetCandidateAsync(string search, int currentPage, int perPage, int userId, string Gender, int minAge, int maxAge, string location, string[]? education, DateTime? createdFrom, DateTime? createdTo, DateTime? lastLoginFrom, DateTime? lastLoginTo, string sortBy, string sortOrder)
        {
            var query = appDbContext.Candidates.Where(c => c.UserId != userId);
            
            if (!string.IsNullOrEmpty(search))
            {
                query = query.Where(c => EF.Functions.ILike(c.Name, $"%{search}%"));
            }
            if (!string.IsNullOrEmpty(Gender))
            {
                query = query.Where(c => c.Gender.ToLower()==Gender.ToLower());
            }
            if (!string.IsNullOrEmpty(location))
            {
                query = query.Where(c => c.Location.ToLower() == location.ToLower());
            }
            var today = DateTime.UtcNow.Date;

            if (minAge > 0)
            {
                var latestDob = today.AddYears(-minAge);
                query = query.Where(c => c.DOB.Date <= latestDob);
            }

            if (maxAge > 0)
            {
                var earliestDob = today.AddYears(-(maxAge + 1)).AddDays(1);
                query = query.Where(c => c.DOB.Date >= earliestDob);
            }


            
            if(education!=null && education.Length > 0)
            {
                query = query.Where(c => education.Contains(c.Education));

            }

            if (createdFrom.HasValue)
            {
                query = query.Where(c =>
                    c.CreatedAt >= createdFrom.Value.Date);
            }

            if (createdTo.HasValue)
            {
                var endDate = createdTo.Value.Date.AddDays(1);

                query = query.Where(c =>
                    c.CreatedAt < endDate);
            }

            if (lastLoginFrom.HasValue)
            {
                query = query.Where(c =>
                    c.LastLogin.HasValue &&
                    c.LastLogin.Value >= lastLoginFrom.Value.Date);
            }

            if (lastLoginTo.HasValue)
            {
                var endDate = lastLoginTo.Value.Date.AddDays(1);

                query = query.Where(c =>
                    c.LastLogin.HasValue &&
                    c.LastLogin.Value < endDate);
            }
            sortBy = string.IsNullOrWhiteSpace(sortBy)? "createdAt": sortBy.Trim();

            sortOrder = string.IsNullOrWhiteSpace(sortOrder)? "desc": sortOrder.Trim().ToLowerInvariant();

            bool descending = sortOrder == "desc";

            IOrderedQueryable<Candidate> orderedQuery =
                sortBy.ToLowerInvariant() switch
                {
                    "createdat" => descending
                        ? query.OrderByDescending(c => c.CreatedAt)
                        : query.OrderBy(c => c.CreatedAt),

                    "lastloginat" => descending
                         ? query.OrderBy(c => c.LastLogin == null)
                                    .ThenByDescending(c => c.LastLogin)
                         : query.OrderBy(c => c.LastLogin == null)
                            .ThenBy(c => c.LastLogin),

                    "age" => descending
                        ? query.OrderBy(c => c.DOB)
                        : query.OrderByDescending(c => c.DOB),

                    _ => throw new ArgumentException("Invalid sort field.")
                };

            orderedQuery = orderedQuery.ThenBy(c => c.CandidateId);

            var totalCount = await query.CountAsync();
            var totalPages = (int)Math.Ceiling((double)totalCount / perPage);
            var list = await orderedQuery
                            .Skip((currentPage - 1) * perPage)
                            .Take(perPage)
                            .Select(c => new CandidateDto
                            {
                                CandidateId = c.CandidateId,
                                Name = c.Name,
                                Address = c.Address,
                                Location = c.Location,
                                DOB = c.DOB,
                                Education = c.Education,
                                Gender = c.Gender,
                                CreatedAt = c.CreatedAt,
                                LastLogin = c.LastLogin
                            })
                            .ToListAsync();
            return new CandidateRespdto
            {
                Candidates = list,
                CurrentPage = currentPage,
                PerPage = perPage,
                TotalPage = totalPages

            };

        }
    }
}
